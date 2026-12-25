/**
 * ==============================================================================
 * 🏷️ REUSABLE SECTION HEADER COMPONENT
 * ==============================================================================
 * ফাইল লোকেশন: src/components/SectionHeader.jsx
 * কাজ:
 *  - প্রতিটি সেকশনের উপরে যে ছোট আইব্রো ট্যাগ (যেমন: FEATURED PROJECTS, ABOUT ME),
 *    বড় টাইটেল এবং সাবটাইটেল ডেসক্রিপশন থাকে, তা রিইউজেবল ফরম্যাটে সুন্দর অ্যানিমেশনের
 *    সাথে রেন্ডার করে।
 *  - ডার্ক ও লাইট উভয় মোডে সেরা ভিজুয়াল কন্ট্রাস্ট প্রদান করে।
 * ==============================================================================
 */

import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, text, align = "left" }) {
  return (
    <motion.div
      className={`mx-auto mb-10 max-w-3xl ${align === "center" ? "text-center" : ""}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ১. ছোট ক্যাপশন বা আইব্রো টেক্সট (যেমন: Technical Skills) */}
      <div className={`mb-3 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-mint light:text-teal-600">
          {eyebrow}
        </p>
        <motion.span
          className="h-[2px] w-12 origin-left rounded-full bg-gradient-to-r from-mint to-transparent light:from-teal-500"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* ২. সেকশনের বড় মেইন টাইটেল */}
      <h2 className="text-3xl font-black leading-tight text-white light:text-slate-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {/* ৩. সেকশনের বিবরণমূলক সাবটাইটেল (ঐচ্ছিক) */}
      {text && (
        <p className="mt-4 sm:mt-5 text-base leading-8 text-white/65 light:text-slate-600 sm:text-lg">
          {text}
        </p>
      )}
    </motion.div>
  );
}
