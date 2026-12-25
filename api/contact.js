/**
 * ==============================================================================
 * 🚀 VERCEL SERVERLESS FUNCTION: FAST CONTACT API
 * ==============================================================================
 * ফাইল লোকেশন: api/contact.js
 * কাজ:
 *  ১. GET রিকোয়েস্টে লাইটওয়েট ওয়ার্ম-আপ রেসপন্স (Cold Start কমানোর জন্য)
 *  ২. POST রিকোয়েস্টে ডাটা ভ্যালিডেশন ও ইনপুট স্যানিটাইজেশন
 *  ৩. MongoDB Atlas সেভ, Gmail SMTP / Resend API, এবং Telegram নোটিফিকেশন
 *     একসাথে Parallel-এ চালানো যাতে ডেলিভারি সর্বোচ্চ দ্রুত হয়
 * ==============================================================================
 */

// ওয়ার্ম ইনভোকেশনে কানেকশন পুনঃব্যবহারের জন্য ক্যাশ (Warm Connection Reuse)
let cachedMongoClientPromise = null;
let cachedTransporter = null;

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function getMongoDb() {
  if (!process.env.MONGODB_URI) return null;
  if (!cachedMongoClientPromise) {
    const { MongoClient } = await import("mongodb");
    const client = new MongoClient(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
    });
    cachedMongoClientPromise = client.connect().catch((err) => {
      cachedMongoClientPromise = null;
      throw err;
    });
  }
  const client = await cachedMongoClientPromise;
  return client.db(process.env.MONGODB_DB || "portfolio");
}

async function getMailTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return null;
  if (!cachedTransporter) {
    const nodemailer = await import("nodemailer");
    cachedTransporter = nodemailer.createTransport({
      service: "gmail",
      pool: true,
      maxConnections: 3,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 8000,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return cachedTransporter;
}

export default async function handler(req, res) {
  // ১. CORS হেডার সেট করা
  res.setHeader("Access-Control-Allow-Credentials", true);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,POST");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // ফর্ম ফোকাস করার সাথে সাথে ফাংশন ওয়ার্ম-আপ করার জন্য GET হ্যান্ডলার
  if (req.method === "GET") {
    return res.status(200).json({ ok: true, status: "ready" });
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed. Please use POST.",
    });
  }

  try {
    const { name, email, subject, message } = req.body || {};

    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim();
    const cleanMessage = String(message || "").trim();
    const cleanSubject = String(subject || "").trim() || `New Portfolio Message from ${cleanName}`;

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required fields.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const recipientEmail = process.env.RECIPIENT_EMAIL || "mdalifhosen876@gmail.com";
    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessage = escapeHtml(cleanMessage);

    const htmlBody = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; background-color: #0b1120; color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background: #131d33; border: 1px solid #1e293b; border-radius: 16px; padding: 28px; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
          <div style="border-bottom: 2px solid #2dd4bf; padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #2dd4bf; margin: 0; font-size: 22px;">New Portfolio Contact Message</h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 6px 0 0 0;">Received from alif-portfolio website</p>
          </div>

          <div style="margin-bottom: 16px;">
            <p style="margin: 6px 0; color: #cbd5e1; font-size: 14px;"><strong style="color: #2dd4bf;">Sender Name:</strong> ${safeName}</p>
            <p style="margin: 6px 0; color: #cbd5e1; font-size: 14px;"><strong style="color: #2dd4bf;">Sender Email:</strong> <a href="mailto:${safeEmail}" style="color: #38bdf8; text-decoration: none;">${safeEmail}</a></p>
            <p style="margin: 6px 0; color: #cbd5e1; font-size: 14px;"><strong style="color: #2dd4bf;">Subject:</strong> ${safeSubject}</p>
          </div>

          <div style="margin-top: 20px; padding: 18px; background-color: #070d18; border-left: 4px solid #2dd4bf; border-radius: 8px;">
            <h4 style="color: #94a3b8; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 10px 0;">Message Content</h4>
            <p style="white-space: pre-wrap; margin: 0; line-height: 1.6; color: #f1f5f9; font-size: 14px;">${safeMessage}</p>
          </div>

          <div style="margin-top: 28px; text-align: center; border-top: 1px solid #1e293b; padding-top: 16px;">
            <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(cleanSubject)}" style="display: inline-block; background-color: #2dd4bf; color: #042f2e; padding: 10px 24px; border-radius: 9999px; text-decoration: none; font-weight: bold; font-size: 13px;">Reply to ${safeName}</a>
          </div>
        </div>
      </div>
    `;

    // ২. সব ডেলিভারি টাস্ক একসাথে Parallel-এ চালানো (Fast Delivery)
    const tasks = [];
    const taskNames = [];

    // Task A: MongoDB Atlas Storage
    if (process.env.MONGODB_URI) {
      taskNames.push("db");
      tasks.push(
        (async () => {
          const db = await getMongoDb();
          if (!db) return false;
          await db.collection("messages").insertOne({
            name: cleanName,
            email: cleanEmail,
            subject: cleanSubject,
            message: cleanMessage,
            ip: req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "Unknown",
            createdAt: new Date(),
          });
          return true;
        })()
      );
    }

    // Task B: Resend HTTP API (সর্বোচ্চ দ্রুত ইমেইল ডেলিভারি ~200ms, যদি RESEND_API_KEY সেট থাকে)
    if (process.env.RESEND_API_KEY) {
      taskNames.push("resend");
      tasks.push(
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>",
            to: [recipientEmail],
            reply_to: cleanEmail,
            subject: `[Portfolio Inquiry] ${cleanSubject}`,
            html: htmlBody,
          }),
        }).then(async (r) => {
          if (!r.ok) throw new Error(await r.text());
          return true;
        })
      );
    }

    // Task C: Gmail SMTP (Nodemailer Pooled Transporter)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      taskNames.push("smtp");
      tasks.push(
        (async () => {
          const transporter = await getMailTransporter();
          if (!transporter) return false;
          await transporter.sendMail({
            from: `"${cleanName}" <${process.env.EMAIL_USER}>`,
            replyTo: cleanEmail,
            to: recipientEmail,
            subject: `[Portfolio Inquiry] ${cleanSubject}`,
            html: htmlBody,
          });
          return true;
        })()
      );
    }

    // Task D: Telegram Instant Alert (যদি TELEGRAM_BOT_TOKEN ও TELEGRAM_CHAT_ID সেট থাকে)
    if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
      taskNames.push("telegram");
      const tgText = `📩 *New Portfolio Message*\n\n*Name:* ${cleanName}\n*Email:* ${cleanEmail}\n*Subject:* ${cleanSubject}\n\n*Message:*\n${cleanMessage}`;
      tasks.push(
        fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: process.env.TELEGRAM_CHAT_ID,
            text: tgText,
            parse_mode: "Markdown",
          }),
        }).then((r) => {
          if (!r.ok) throw new Error(`Telegram status ${r.status}`);
          return true;
        })
      );
    }

    if (tasks.length === 0) {
      return res.status(200).json({
        success: true,
        deliveredVia: "standby",
        message: "Message received! (Add EMAIL_USER & EMAIL_PASS or RESEND_API_KEY in Vercel to activate instant inbox delivery)",
      });
    }

    const results = await Promise.allSettled(tasks);
    const summary = {};
    results.forEach((result, idx) => {
      const key = taskNames[idx];
      if (result.status === "fulfilled" && result.value) {
        summary[key] = true;
      } else {
        summary[key] = false;
        console.error(`Contact task [${key}] failed:`, result.reason?.message || result.reason);
      }
    });

    const emailSent = Boolean(summary.resend || summary.smtp || summary.telegram);
    const dbSaved = Boolean(summary.db);

    if (!emailSent && !dbSaved) {
      return res.status(500).json({
        success: false,
        message: "Unable to deliver message automatically right now. Please reach out via WhatsApp or Email.",
      });
    }

    return res.status(200).json({
      success: true,
      dbSaved,
      emailSent,
      message: "Thank you! Your message has been delivered directly to Md Alif Hosen.",
    });
  } catch (error) {
    console.error("Contact API Server Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to deliver message automatically right now. Please reach out via WhatsApp or Email.",
      error: error.message,
    });
  }
}
