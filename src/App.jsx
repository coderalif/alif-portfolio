/**
 * ==============================================================================
 * 🌟 MAIN APPLICATION COMPONENT (MD ALIF HOSEN PORTFOLIO)
 * ==============================================================================
 * ফাইল লোকেশন: src/App.jsx
 * কাজ:
 *  ১. গ্লোবাল লেআউট ও ব্যাকড্রপ লাইটিং
 *  ২. থিম স্টেট ম্যানেজমেন্ট (ডার্ক/লাইট এবং localStorage পারসিস্টেন্স)
 *  ৩. পেজ স্ক্রল প্রগ্রেস বার ও ব্যাক-টু-টপ বাটন
 *  ৪. ফুটার ও সোশ্যাল অ্যাক্সেস
 * ==============================================================================
 */

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMoon,
  FiSun,
} from "react-icons/fi";
import { FaFacebook, FaWhatsapp } from "react-icons/fa6";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import TechMarquee from "./components/TechMarquee.jsx";
import { developer } from "./data/portfolio.js";

// ফুটারের জন্য সোশ্যাল লিংক কনফিগারেশন
const socialLinks = [
  { href: developer.github, label: "GitHub", icon: FiGithub },
  { href: developer.linkedin, label: "LinkedIn", icon: FiLinkedin },
  { href: developer.whatsappLink, label: "WhatsApp", icon: FaWhatsapp },
  { href: developer.facebook, label: "Facebook", icon: FaFacebook },
  { href: `mailto:${developer.email}`, label: "Email", icon: FiMail },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // থিম স্টেট (ইউজার আগেরবার লাইট নাকি ডার্ক রেখেছিল তা ব্রাউজারের localStorage থেকে পড়া)
  const [isLight, setIsLight] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "light";
    } catch {
      // Fallback
    }
    return false;
  });

  // পেজ লোডিং স্ক্রিন টাইমার
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timer);
  }, []);

  // থিম পরিবর্তন হলে html ট্যাগে "light" ক্লাস টগল এবং মেমোরিতে সেভ
  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
    try {
      localStorage.setItem("theme", isLight ? "light" : "dark");
    } catch {
      // Fallback
    }
  }, [isLight]);

  // ব্যাক-টু-টপ বাটন ভিজিবিলিটি ক্যালকুলেশন
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* ১. ইনিশিয়াল ইন্ট্রো লোডিং স্ক্রিন */}
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      {/* ২. স্প্রিং-স্মুথ টপ স্ক্রল প্রগ্রেস ইন্ডিকেটর */}
      <motion.div
        className="fixed left-0 top-0 z-[80] h-1 w-full origin-left bg-gradient-to-r from-mint via-amber to-rose"
        style={{ scaleX: smoothProgress }}
      />

      {/* ৩. মূল কন্টেইনার */}
      <div className="min-h-screen overflow-x-hidden bg-[#050816] text-white transition-colors duration-500 light:bg-[#f8fafc] light:text-slate-900">
        <SiteBackdrop />
        <CursorSpotlight isLight={isLight} />
        <Navbar isLight={isLight} onToggleTheme={() => setIsLight((value) => !value)} />
        
        {/* প্রধান সেকশনসমূহ */}
        <main>
          <Hero />
          <TechMarquee />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>

        {/* ফুটার */}
        <Footer isLight={isLight} onToggleTheme={() => setIsLight((value) => !value)} />

        {/* ৪. ব্যাক টু টপ বাটন */}
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              aria-label="Back to top"
              className="fixed bottom-6 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/10 text-white shadow-premium backdrop-blur-xl transition hover:-translate-y-1 hover:border-mint/50 hover:text-mint light:border-slate-200 light:bg-white/90 light:text-slate-900"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <FiArrowUp />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

// সিনেম্যাটিক লোডিং কার্টেইন স্ক্রিন
function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-[#050816]"
      initial={{ y: 0, opacity: 1 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <div className="text-center">
        <motion.div
          className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl border border-mint/30 bg-white/10 text-2xl font-black text-mint shadow-glow"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.95, 1.06, 1], rotate: [0, 6, -6, 0], opacity: 1 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        >
          A
        </motion.div>
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/65">
          {developer.name}
        </p>
        <div className="mx-auto mt-4 h-0.5 w-36 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full w-full origin-left bg-gradient-to-r from-mint via-amber to-rose"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
}

// ডেস্কটপ মাউস কার্সর স্পটলাইট (জিরো রি-রেন্ডার, GPU স্প্রিং ট্র্যাকিং)
function CursorSpotlight({ isLight }) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY]);

  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, ${
    isLight ? "rgba(13, 148, 136, 0.08)" : "rgba(45, 212, 191, 0.09)"
  }, transparent 75%)`;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      style={{ background }}
    />
  );
}

// ব্যাকগ্রাউন্ড গ্রিড ও লিভিং অ্যাম্বিয়েন্ট অরা গ্লো
function SiteBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid bg-[length:44px_44px] opacity-40 light:hidden" />
      <div className="absolute inset-0 bg-hero-grid-light bg-[length:44px_44px] hidden light:block opacity-100" />
      <motion.div
        className="absolute left-1/2 top-[-20rem] h-[45rem] w-[45rem] -translate-x-1/2 rounded-full bg-mint/10 blur-[120px] light:bg-teal-400/20"
        animate={{ scale: [1, 1.08, 1], y: [0, 24, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-20rem] right-[-10rem] h-[45rem] w-[45rem] rounded-full bg-rose/10 blur-[130px] light:bg-sky-400/20"
        animate={{ scale: [1, 1.1, 1], x: [0, -28, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[40%] left-[-15rem] h-[35rem] w-[35rem] rounded-full bg-amber/5 blur-[120px] light:bg-amber-300/15"
        animate={{ scale: [1, 1.12, 1], y: [0, -24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// এলিগেন্ট ফুটার কম্পোনেন্ট (Requirement 11)
function Footer({ isLight, onToggleTheme }) {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-10 light:border-slate-200 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-black text-white light:text-slate-950">{developer.name}</p>
          <p className="text-xs font-semibold text-mint">{developer.title}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-white/50 light:text-slate-500">
            <FiMapPin className="shrink-0 text-mint" /> {developer.location}
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between md:justify-end">
          <div className="flex flex-wrap items-center gap-2.5">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-mint/40 hover:text-mint light:border-slate-200 light:bg-white light:text-slate-600"
                >
                  <Icon size={18} />
                </a>
              );
            })}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-amber/40 hover:text-amber light:border-slate-200 light:bg-white light:text-slate-700"
            >
              {isLight ? <FiMoon size={18} /> : <FiSun size={18} />}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/40 light:border-slate-200 light:text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {developer.name}. All rights reserved.</p>
        <p>Built with React, Vite, Framer Motion & Tailwind CSS</p>
      </div>
    </footer>
  );
}
