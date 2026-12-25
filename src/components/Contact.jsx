/**
 * ==============================================================================
 * 📬 CONTACT & INTERACTIVE MESSAGE ENGINE (REQUIREMENT 10)
 * ==============================================================================
 * ফাইল লোকেশন: src/components/Contact.jsx
 * কাজ:
 *  ১. সরাসরি যোগাযোগের মাধ্যম (ইমেইল, ফোন, হোয়াটসঅ্যাপ, গিটহাব, লিঙ্কডইন)
 *  ২. ফুলস্ট্যাক কন্টাক্ট ফর্ম যা Vercel Serverless API (/api/contact)-এর মাধ্যমে
 *     সরাসরি আপনার জিমেইলে ইমেইল পাঠায় এবং MongoDB Atlas-এ মেসেজ জমা রাখে
 *  ৩. সেন্ডিং স্টেট ও সাকসেস নোটিফিকেশন অ্যালার্ট
 * ==============================================================================
 */

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiGithub,
  FiLinkedin,
  FiLoader,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiZap,
} from "react-icons/fi";
import { FaGoogleDrive, FaWhatsapp } from "react-icons/fa6";
import { developer } from "../data/portfolio.js";
import SectionHeader from "./SectionHeader.jsx";

// কন্টাক্ট চ্যানেলসমূহের তালিকা
const contactChannels = [
  {
    icon: FiMail,
    label: "Email Address",
    value: developer.email,
    href: `mailto:${developer.email}`,
    action: "Send Email",
  },
  {
    icon: FiPhone,
    label: "Phone Number",
    value: developer.phone,
    href: `tel:${developer.phone}`,
    action: "Call Direct",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp Number",
    value: developer.whatsapp,
    href: developer.whatsappLink,
    action: "Chat on WhatsApp",
    badge: "Fastest Reply",
    color: "text-[#25D366]",
  },
  {
    icon: FiGithub,
    label: "GitHub Profile",
    value: "coderalif",
    href: developer.github,
    action: "Follow & Star",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn Profile",
    value: "alif26",
    href: developer.linkedin,
    action: "Connect",
  },
  {
    icon: FaGoogleDrive,
    label: "Official Resume",
    value: "Google Drive PDF",
    href: developer.resumeDriveUrl,
    action: "View on Drive",
    badge: "Verified CV",
    color: "text-amber-400",
  },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const warmedUpRef = useRef(false);

  // ফর্মে ফোকাস করার সাথে সাথেই Vercel Serverless Function ওয়ার্ম-আপ করা (Zero Cold Start)
  const warmUpApi = () => {
    if (warmedUpRef.current) return;
    warmedUpRef.current = true;
    fetch("/api/contact", { method: "GET" }).catch(() => {});
  };

  // ফর্ম সাবমিট হ্যান্ডলার (Vercel Serverless Function /api/contact কল করে)
  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const startedAt = performance.now();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
    };

    const whatsappText = encodeURIComponent(
      `Hello Alif! I just sent a message from your portfolio.\n\nName: ${payload.name}\nSubject: ${payload.subject}\nMessage: ${payload.message}`
    );
    const whatsappQuickUrl = `${developer.whatsappLink}?text=${whatsappText}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));
      const elapsedSec = ((performance.now() - startedAt) / 1000).toFixed(2);

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          elapsed: elapsedSec,
          message: data.message || "Thank you! Your message has been sent directly to Md Alif Hosen.",
          whatsappUrl: whatsappQuickUrl,
        });
        form.reset();
      } else {
        throw new Error(data.message || "Server delivery failed.");
      }
    } catch (err) {
      // নেটওয়ার্ক ফেইলিউর বা টাইমআউট হলে মেইল অ্যাপ ও হোয়াটসঅ্যাপ ফলব্যাক
      const subject = encodeURIComponent(payload.subject || `Inquiry from ${payload.name}`);
      const body = encodeURIComponent(
        `Hello Alif,\n\n${payload.message}\n\nSender: ${payload.name}\nEmail: ${payload.email}`
      );
      setStatus({
        type: "fallback",
        message: "Automated API delivery encountered an issue. Use instant WhatsApp or Email below:",
        fallbackUrl: `mailto:${developer.email}?subject=${subject}&body=${body}`,
        whatsappUrl: whatsappQuickUrl,
      });
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Have a project, role, or collaboration in mind?"
          text="Send a message directly via email, phone, or WhatsApp. I usually respond within a few hours."
        />

        <div className="grid gap-8 lg:grid-cols-[.95fr_1.05fr]">
          {/* ========================================================= */}
          {/* বাম দিকের কলাম: সরাসরি যোগাযোগের চ্যানেল কার্ডসমূহ (Req 10) */}
          {/* ========================================================= */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
          >
            {/* লোকেশন ও ফুলস্ট্যাক অ্যাভেইল্যাবিলিটি নোট */}
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 light:border-slate-200/90 light:bg-white light:shadow-sm">
              <FiMapPin className="mt-1 shrink-0 text-mint light:text-teal-600" size={18} />
              <div>
                <p className="font-bold text-white light:text-slate-900">
                  Based in {developer.location}
                </p>
                <p className="mt-0.5 text-xs text-white/55 light:text-slate-500">
                  Available for remote work, contracts, and full stack developer roles worldwide.
                </p>
              </div>
            </div>

            {/* চ্যানেল কার্ডসমূহের তালিকা */}
            <div className="grid gap-3 sm:grid-cols-1">
              {contactChannels.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-3.5 sm:p-4 transition hover:-translate-y-0.5 hover:border-mint/40 light:border-slate-200/90 light:bg-white light:shadow-sm hover:light:border-teal-400 hover:light:shadow-md"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-mint ${item.color || "text-mint"} light:bg-teal-50 light:text-teal-700`}>
                        <Icon size={20} />
                      </span>
                      <div className="min-w-0">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/45 light:text-slate-400">
                          {item.label}
                          {item.badge && (
                            <span className="rounded-full bg-[#25D366]/20 px-2 py-0.5 text-[10px] font-bold text-[#25D366]">
                              {item.badge}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block truncate font-semibold text-white light:text-slate-900">
                          {item.value}
                        </span>
                      </div>
                    </div>

                    <span className="hidden sm:inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-white/70 transition group-hover:border-mint/50 group-hover:bg-mint group-hover:text-[#050816] light:border-slate-200 light:bg-slate-100 light:text-slate-700">
                      {item.action}
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* ========================================================= */}
          {/* ডানদিকের কলাম: ইন্টারঅ্যাকটিভ কন্টাক্ট ফর্ম (Backend API)  */}
          {/* ========================================================= */}
          <motion.div
            className="rounded-3xl border border-white/10 bg-[#07101f]/75 p-5 sm:p-8 shadow-premium backdrop-blur-xl light:border-slate-200/90 light:bg-white light:shadow-lg"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-black text-white light:text-slate-900">
                  Send a Direct Message
                </h3>
                <p className="mt-1 text-xs text-white/55 light:text-slate-500">
                  Delivers directly to {developer.email} via Vercel Serverless API.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-[11px] font-bold text-mint light:border-teal-200 light:bg-teal-50 light:text-teal-700">
                <FiZap size={12} /> Fast Delivery
              </span>
            </div>

            <form onSubmit={onSubmit} onFocus={warmUpApi} className="mt-6 space-y-4">
              {/* বট প্রতিরোধী হানিপট ফিল্ড (ইউজারের জন্য অদৃশ্য) */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your Name" name="name" autoComplete="name" maxLength={100} placeholder="John Doe" required />
                <Field label="Your Email" name="email" type="email" autoComplete="email" maxLength={160} placeholder="john@example.com" required />
              </div>

              <Field
                label="Subject"
                name="subject"
                maxLength={200}
                placeholder="Project Inquiry / Job Opportunity"
                required
              />

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-[0.16em] text-white/55 light:text-slate-500"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={3000}
                  rows={4}
                  placeholder="Tell me about your project goals, scope, and timeline..."
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white outline-none transition focus:border-mint/60 light:border-slate-200 light:bg-slate-50/80 light:text-slate-900 light:focus:bg-white light:focus:border-teal-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-mint px-6 text-sm font-extrabold text-[#050816] transition hover:bg-white disabled:opacity-70 shadow-glow cursor-pointer light:bg-slate-900 light:text-white light:hover:bg-teal-600"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" /> Delivering Message...
                  </>
                ) : (
                  <>Send Message <FiSend /></>
                )}
              </button>

              {/* সাবমিশন স্টেটাস মেসেজ */}
              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 rounded-2xl border p-4 text-xs leading-6 ${
                    status.type === "success"
                      ? "border-mint/30 bg-mint/10 text-mint light:border-teal-300 light:bg-teal-50 light:text-teal-900"
                      : "border-amber/30 bg-amber/10 text-amber light:border-amber-300 light:bg-amber-50 light:text-amber-900"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-bold text-sm">
                    <div className="flex items-center gap-2">
                      {status.type === "success" ? <FiCheckCircle /> : <FiAlertCircle />}
                      <span>{status.type === "success" ? "Message Delivered!" : "Instant Alternatives"}</span>
                    </div>
                    {status.elapsed && (
                      <span className="rounded-full bg-mint/20 px-2 py-0.5 text-[11px] font-bold text-mint light:bg-teal-100 light:text-teal-800">
                        {status.elapsed}s
                      </span>
                    )}
                  </div>
                  <p className="mt-1">{status.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {status.whatsappUrl && (
                      <a
                        href={status.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 font-bold text-[#050816] transition hover:brightness-110"
                      >
                        <FaWhatsapp size={14} /> Instant WhatsApp
                      </a>
                    )}
                    {status.fallbackUrl && (
                      <a
                        href={status.fallbackUrl}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber px-3 py-1.5 font-bold text-[#050816] transition hover:bg-white"
                      >
                        Open Email App <FiSend size={12} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ইনপুট ফিল্ড সাব-কম্পোনেন্ট (WCAG 2.2 AA লেবেল অ্যাসোসিয়েশনসহ)
function Field({ label, name, type = "text", placeholder, required = false, autoComplete, maxLength }) {
  const inputId = `contact-${name}`;
  return (
    <div>
      <label
        htmlFor={inputId}
        className="block text-xs font-bold uppercase tracking-[0.16em] text-white/55 light:text-slate-500"
      >
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        placeholder={placeholder}
        className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition focus:border-mint/60 light:border-slate-200 light:bg-slate-50 light:text-slate-900 light:focus:bg-white light:focus:border-teal-500"
      />
    </div>
  );
}
