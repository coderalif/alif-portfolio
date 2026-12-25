/**
 * ==============================================================================
 * 🚀 HERO SECTION COMPONENT (REQUIREMENT 1, 2, 3, 4)
 * ==============================================================================
 * ফাইল লোকেশন: src/components/Hero.jsx
 * কাজ:
 *  ১. প্রফেশনাল ডেজিগনেশন এবং ডায়নামিক টাইপিং অ্যানিমেশন (Requirement 2)
 *  ২. প্রফেশনাল পোর্ট্রেট ফটো ও ব্যাজ (Requirement 2)
 *  ৩. ১-ক্লিক রিজিউমি ডাউনলোড বাটন (Requirement 3)
 *  ৪. সোশ্যাল মিডিয়া লিংকসমূহ (GitHub, LinkedIn, WhatsApp, Facebook) (Requirement 4)
 *  ৫. লাইভ কাউন্টার স্ট্যাটস
 * ==============================================================================
 */

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from "react-icons/fi";
import { FaFacebook, FaGoogleDrive, FaWhatsapp } from "react-icons/fa6";
import AnimatedCounter from "./AnimatedCounter.jsx";
import { developer, stats } from "../data/portfolio.js";

const easeOutExpo = [0.22, 1, 0.36, 1];

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOutExpo },
  },
};

export default function Hero() {
  // ১. টাইপিং অ্যানিমেশনের টাইটেল তালিকা
  const phrases = useMemo(
    () => [
      "Full Stack Web Developer",
      "React.js & Next.js Specialist",
      "Node.js & Express API Builder",
      "MERN Stack Engineer",
    ],
    []
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // টাইপিং ও ডিলিটিং ইফেক্ট নিয়ন্ত্রণ
  useEffect(() => {
    const phrase = phrases[phraseIndex];
    const delay = deleting ? 40 : 75;
    const timer = window.setTimeout(() => {
      if (!deleting && text === phrase) {
        window.setTimeout(() => setDeleting(true), 1200);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
        return;
      }
      setText(phrase.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, phraseIndex, phrases, text]);

  return (
    <section id="home" className="relative z-10 flex min-h-[100dvh] items-center px-4 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 sm:gap-12 lg:grid-cols-[1.1fr_.9fr]">
        
        {/* ========================================================= */}
        {/* বাম দিকের কলাম: ইন্ট্রো, ডেজিগনেশন, অ্যাকশন বাটন ও সোশ্যাল */}
        {/* ========================================================= */}
        <motion.div variants={heroContainer} initial="hidden" animate="visible">
          {/* কাজের জন্য অ্যাভেইলেবিলিটি ব্যাজ */}
          <motion.div
            variants={heroItem}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-mint backdrop-blur-xl light:border-teal-200 light:bg-teal-50 light:text-teal-800 light:shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75 light:bg-teal-500" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint shadow-[0_0_18px_rgba(45,212,191,.9)] light:bg-teal-500" />
            </span>
            Available for Full Stack Opportunities
          </motion.div>

          <motion.p variants={heroItem} className="text-lg font-bold text-white/70 light:text-slate-600">
            Hello, I am <span className="text-white light:text-slate-900 font-black">{developer.name}</span>
          </motion.p>

          <motion.h1
            variants={heroItem}
            className="mt-2 max-w-4xl text-3xl font-black leading-[1.08] tracking-tight text-white light:text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Building modern web apps with{" "}
            <span className="bg-gradient-to-r from-mint via-teal-200 to-amber bg-clip-text text-transparent light:from-teal-600 light:via-emerald-500 light:to-amber-600">
              clean code
            </span>{" "}
            and high performance.
          </motion.h1>

          {/* ডায়নামিক টাইপিং অ্যানিমেশন */}
          <motion.div
            variants={heroItem}
            className="mt-4 min-h-9 text-xl font-extrabold text-mint sm:text-2xl light:text-teal-600"
          >
            <span>{text}</span>
            <span className="ml-1 inline-block h-6 w-[3px] translate-y-1 bg-amber animate-blink" />
          </motion.div>

          <motion.p
            variants={heroItem}
            className="mt-5 max-w-2xl text-base leading-8 text-white/65 light:text-slate-600 sm:text-lg"
          >
            A passionate {developer.designation} based in {developer.location}. I specialize in crafting
            responsive React frontends, robust Node.js REST APIs, and scalable MongoDB/MySQL backends.
          </motion.p>

          {/* অ্যাকশন বাটনসমূহ (Hire Me, Download Resume, View Projects) */}
          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
          >
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-mint px-6 text-sm font-extrabold text-[#050816] shadow-glow transition hover:-translate-y-0.5 hover:bg-white light:bg-slate-900 light:text-white light:hover:bg-teal-600 light:shadow-md"
            >
              Hire Me <FiArrowRight />
            </a>

            {/* Requirement 3: ১-ক্লিক রিজিউমি ডাউনলোড বাটন */}
            <a
              href={developer.resumeUrl}
              download="Md_Alif_Hosen_Resume.pdf"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-mint/40 bg-white/[0.08] px-6 text-sm font-extrabold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-mint hover:bg-mint/20 hover:text-mint light:border-slate-300 light:bg-white light:text-slate-800 light:hover:border-teal-500 light:hover:bg-teal-50 light:shadow-sm"
              title="Download Md Alif Hosen's Resume"
            >
              <FiDownload className="text-mint light:text-teal-600" /> Download Resume
            </a>

            {/* গুগল ড্রাইভ ভিউ বাটন (Google Drive Resume View) */}
            <a
              href={developer.resumeDriveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-5 text-sm font-extrabold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-amber hover:bg-amber/20 hover:text-amber light:border-amber-300 light:bg-amber-50 light:text-amber-900 light:hover:border-amber-500 light:hover:bg-amber-100 light:shadow-sm"
              title="View Md Alif Hosen's Resume on Google Drive"
            >
              <FaGoogleDrive className="text-amber light:text-amber-600" /> Google Drive
            </a>

            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 text-sm font-bold text-white/80 transition hover:-translate-y-0.5 hover:border-white/30 hover:text-white light:border-slate-200 light:bg-white light:text-slate-700 light:hover:border-slate-300 light:shadow-sm"
            >
              View Projects
            </a>
          </motion.div>

          {/* Requirement 4: সোশ্যাল মিডিয়া লিংকসমূহ */}
          <motion.div variants={heroItem} className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-white/40 light:text-slate-400">
              Connect:
            </span>

            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-medium text-white/80 transition hover:border-mint/50 hover:text-mint light:border-slate-200 light:bg-white light:text-slate-700"
              href={developer.github}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> GitHub
            </a>

            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-medium text-white/80 transition hover:border-mint/50 hover:text-mint light:border-slate-200 light:bg-white light:text-slate-700"
              href={developer.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin /> LinkedIn
            </a>

            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-medium text-white/80 transition hover:border-mint/50 hover:text-mint light:border-slate-200 light:bg-white light:text-slate-700"
              href={developer.whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp className="text-[#25D366]" /> WhatsApp
            </a>

            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-medium text-white/80 transition hover:border-mint/50 hover:text-mint light:border-slate-200 light:bg-white light:text-slate-700"
              href={developer.facebook}
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook className="text-[#1877F2]" /> Facebook
            </a>
          </motion.div>

          {/* লাইভ কাউন্টার স্ট্যাটস */}
          <motion.div variants={heroItem} className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((item) => (
              <AnimatedCounter key={item.label} {...item} />
            ))}
          </motion.div>
        </motion.div>

        {/* ========================================================= */}
        {/* ডানদিকের কলাম: প্রফেশনাল পোর্ট্রেট ফটো ও হাইলাইট কার্ড (Req 2) */}
        {/* ========================================================= */}
        <motion.div
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[480px]"
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: easeOutExpo }}
        >
          {/* অ্যানিমেটেড অরা গ্লো ইফেক্ট */}
          <motion.div
            className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-mint/25 via-transparent to-rose/25 blur-2xl"
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* পোর্ট্রেট কার্ড */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/[0.06] p-3.5 shadow-premium backdrop-blur-2xl light:border-slate-200 light:bg-white sm:p-4"
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0b1220]">
              <img
                className="aspect-[4/5] w-full object-cover object-[center_60%] transition duration-700 group-hover:scale-105"
                src="/profile/alif-profile.jpg"
                alt={`${developer.name} - Professional Full Stack Developer`}
                onError={(event) => {
                  event.currentTarget.src =
                    "https://i.ibb.co.com/7tL6bkqc/DSC0045.jpg";
                }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050816] via-[#050816]/75 to-transparent p-6">
                <span className="inline-block rounded-full bg-mint/20 px-3 py-1 text-xs font-bold text-mint backdrop-blur-md">
                  {developer.title}
                </span>
                <h2 className="mt-2 text-2xl font-black text-white">{developer.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/60">
                  <FiMapPin className="text-mint" /> {developer.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* ব্যাজ ১: এক্সপার্টিজ (ফ্লোটিং প্যারালাক্স) */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 top-10 hidden rounded-2xl border border-white/12 bg-[#07101f]/90 p-4 shadow-premium backdrop-blur-xl light:border-slate-200/90 light:bg-white/95 light:shadow-xl md:block"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint light:text-teal-700">Expertise</p>
            <p className="mt-1 text-sm font-bold text-white light:text-slate-900">MERN Stack Apps</p>
          </motion.div>

          {/* ব্যাজ ২: এডুকেশন (ফ্লোটিং প্যারালাক্স) */}
          <motion.div
            animate={{ y: [6, -6, 6] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 bottom-14 hidden rounded-2xl border border-white/12 bg-[#07101f]/90 p-4 shadow-premium backdrop-blur-xl light:border-slate-200/90 light:bg-white/95 light:shadow-xl md:block"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint light:text-teal-700">Education</p>
            <p className="mt-1 text-sm font-bold text-white light:text-slate-900">Kurigram Polytechnic</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
