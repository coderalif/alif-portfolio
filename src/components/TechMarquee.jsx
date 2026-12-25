/**
 * ==============================================================================
 * ✨ INFINITE KINETIC TECH STACK MARQUEE (INTERNATIONAL SHOWCASE RIBBON)
 * ==============================================================================
 * ফাইল লোকেশন: src/components/TechMarquee.jsx
 * কাজ:
 *  - Hero সেকশনের নিচে স্মুথ, ইনফিনিট হরিজন্টাল টেক-স্ট্যাক স্ক্রোলিং রিবন
 *  - হোভারে অটো-পজ এবং দুই পাশে এলিগেন্ট গ্রেডিয়েন্ট ফেড মাস্ক
 * ==============================================================================
 */

import { motion } from "framer-motion";

const techStackItems = [
  "Next.js",
  "React 18",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Prisma ORM",
  "Tailwind CSS",
  "Framer Motion",
  "Stripe API",
  "JWT Auth",
  "Docker",
  "Vercel",
];

export default function TechMarquee() {
  return (
    <div
      aria-label="Core technology stack"
      className="relative z-10 overflow-hidden border-y border-white/10 bg-white/[0.02] py-4 backdrop-blur-md light:border-slate-200 light:bg-slate-50/70"
    >
      {/* দুই পাশের স্মুথ ফেড মাস্ক */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050816] to-transparent light:from-[#f8fafc] sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050816] to-transparent light:from-[#f8fafc] sm:w-28" />

      <div className="group flex w-max">
        <motion.div
          className="flex shrink-0 items-center gap-4 pr-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...techStackItems, ...techStackItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white/75 transition hover:border-mint/40 hover:text-mint light:border-slate-200 light:bg-white light:text-slate-700 light:shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-mint light:bg-teal-600" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
