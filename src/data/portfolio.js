/**
 * ==============================================================================
 * 🌟 PORTFOLIO DATA CONFIGURATION (MD ALIF HOSEN)
 * ==============================================================================
 * ফাইল লোকেশন: src/data/portfolio.js
 * কাজ:
 *  - এই ফাইলে আপনার পোর্টফোলিওর সমস্ত তথ্য গুছিয়ে রাখা হয়েছে।
 *  - আপনি নাম, ইমেইল, প্রজেক্ট, স্কিল পরিবর্তন বা নতুন কিছু যোগ করতে চাইলে
 *    শুধু এই ফাইলে এডিট করলেই সম্পূর্ণ ওয়েবসাইটে তা অটোমেটিক আপডেট হয়ে যাবে।
 * ==============================================================================
 */

import {
  FiActivity,
  FiBookOpen,
  FiCamera,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiServer,
  FiTool,
} from "react-icons/fi";

// ==============================================================================
// ১. ডেভেলপার পরিচিতি ও সোশ্যাল লিংক (Developer Information) - Requirement 2, 4, 10
// ==============================================================================
export const developer = {
  name: "Md Alif Hosen",                                      // আপনার পুরো নাম
  title: "Full Stack Developer",                              // সংক্ষিপ্ত পদবি
  designation: "Full Stack Web Developer (MERN / React & Node.js)", // বিস্তারিত ডেজিগনেশন
  location: "Rangpur, Bangladesh",                            // আপনার বর্তমান ঠিকানা
  email: "mdalifhosen876@gmail.com",                          // যোগাযোগের অফিসিয়াল ইমেইল
  phone: "+8801795713804",                                    // সরাসরি ফোন নম্বর
  whatsapp: "+8801795713804",                                 // হোয়াটসঅ্যাপ নম্বর
  whatsappLink: "https://wa.me/8801795713804",                // সরাসরি হোয়াটসঅ্যাপ চ্যাটের লিংক
  portfolio: "https://alif-portfolio-two.vercel.app/",        // লাইভ পোর্টফোলিও লিংক
  github: "https://github.com/coderalif",                     // গিটহাব প্রোফাইল লিংক
  linkedin: "https://www.linkedin.com/in/alif26/",            // লিঙ্কডইন প্রোফাইল লিংক
  facebook: "https://facebook.com/coderalif",                 // ফেসবুক প্রোফাইল লিংক
  resumeUrl: "/resume.pdf",                                   // public/resume.pdf ফাইল থেকে ডাউনলোড হবে
  resumeDriveUrl: "https://drive.google.com/file/d/1ivEA4Z_6Nh6RgY7LrXA5P7UUYPUE7xvl/view?usp=sharing", // গুগল ড্রাইভ রিজিউমি ভিউ লিংক
};

// ==============================================================================
// ২. নেভিগেশন বার মেনু লিংকসমূহ (Navbar Navigation Links) - Requirement 1
// ==============================================================================
export const navItems = [
  { label: "Home", href: "#home" },             // হিরো সেকশনে যাওয়ার লিংক
  { label: "About", href: "#about" },           // অ্যাবাউট মি সেকশনে যাওয়ার লিংক
  { label: "Skills", href: "#skills" },         // টেকনিক্যাল স্কিলস সেকশনে যাওয়ার লিংক
  { label: "Experience", href: "#experience" }, // কাজের অভিজ্ঞতা সেকশনে যাওয়ার লিংক
  { label: "Projects", href: "#projects" },     // প্রজেক্ট সেকশনে যাওয়ার লিংক
  { label: "Education", href: "#education" },   // শিক্ষাগত যোগ্যতা সেকশনে যাওয়ার লিংক
  { label: "Contact", href: "#contact" },       // সরাসরি কন্টাক্ট সেকশনে যাওয়ার লিংক
];

// ==============================================================================
// ৩. হিরো সেকশনের লাইভ কাউন্টার স্ট্যাটস (Hero Key Stats)
// ==============================================================================
export const stats = [
  { value: 18, suffix: "+", label: "Projects completed" }, // সফলভাবে সমাপ্ত প্রজেক্ট সংখ্যা
  { value: 10, suffix: "+", label: "Core technologies" },   // প্রধান প্রযুক্তিসমূহ
  { value: 2, suffix: "+", label: "Years experience" },     // কাজের অভিজ্ঞতা
];

// ==============================================================================
// ৪. টেকনিক্যাল স্কিলস (Technical Skills by Category) - Requirement 6
// ==============================================================================
// প্রতিটি স্কিলের নাম এবং ০ থেকে ১০০ পর্যন্ত আপনার দক্ষতার পারসেন্টেজ
export const skillGroups = [
  {
    title: "Frontend Development",
    icon: FiLayers,
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML5 / CSS3", level: 96 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Backend Development",
    icon: FiServer,
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 88 },
      { name: "RESTful APIs", level: 90 },
      { name: "JWT Authentication", level: 86 },
      { name: "API Security", level: 82 },
    ],
  },
  {
    title: "Database Management",
    icon: FiDatabase,
    skills: [
      { name: "MongoDB", level: 88 },
      { name: "Mongoose ODM", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "Data Modeling", level: 84 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: FiTool,
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Vite", level: 92 },
      { name: "Postman", level: 88 },
      { name: "Docker (Basics)", level: 75 },
      { name: "Netlify / Vercel", level: 90 },
    ],
  },
];

// ==============================================================================
// ৫. শখ ও কোডিংয়ের বাইরের আগ্রহ (Hobbies & Interests) - Requirement 5
// ==============================================================================
export const hobbies = [
  {
    icon: FiActivity,
    title: "Playing Cricket & Football",
    description: "Active outdoor sports keep my energy high, sharpen focus, and teach effective team collaboration.",
  },
  {
    icon: FiCpu,
    title: "Exploring Electronics & Hardware",
    description: "As an Electronics Technology student, I love tinkering with circuit boards, microcontrollers, and DIY tech.",
  },
  {
    icon: FiCamera,
    title: "Traveling & Nature Photography",
    description: "Exploring new scenic spots, capturing natural aesthetics, and refreshing creative problem-solving perspectives.",
  },
  {
    icon: FiBookOpen,
    title: "Tech Reading & Problem Solving",
    description: "Reading tech engineering blogs, exploring open source repositories, and learning modern architectural patterns.",
  },
];

// ==============================================================================
// ৬. শিক্ষাগত যোগ্যতা (Educational Qualifications) - Requirement 7
// ==============================================================================
export const educationList = [
  {
    degree: "Diploma in Electronics Technology",
    institution: "Kurigram Polytechnic Institute",
    location: "Kurigram, Bangladesh",
    period: "2021 – Present (Running)",
    status: "Running / Present",
    description: "Studying core electronics engineering, digital logic circuits, microprocessors, and applied technical mathematics alongside advanced self-taught web software development.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Rangpur Division Board",
    location: "Rangpur, Bangladesh",
    period: "Completed",
    status: "Completed",
    description: "Completed secondary education in Science with a strong grounding in physics, mathematics, and computer basics.",
  },
];

// ==============================================================================
// ৭. কাজের অভিজ্ঞতা (Professional Experience Timeline) - Requirement 8
// ==============================================================================
export const experienceList = [
  {
    role: "Full Stack Web Developer (Independent & Projects)",
    company: "Self-Employed / Remote Projects",
    period: "2023 – Present",
    type: "Freelance & Practical Experience",
    points: [
      "Built and deployed 18+ web applications including SaaS dashboards, REST APIs, and full stack portals.",
      "Engineered frontend user interfaces using React, Tailwind CSS, and Framer Motion with sub-second initial load times.",
      "Constructed secure Node.js/Express backend architectures with JWT auth, password hashing, and input validation.",
      "Integrated MongoDB and MySQL databases with scalable schemas and efficient data pipelines.",
    ],
  },
  {
    role: "Frontend Developer (Project Apprentice)",
    company: "Web Development Training & Collaboration",
    period: "2022 – 2023",
    type: "Practical Training",
    points: [
      "Mastered responsive layout development, mobile-first design systems, and cross-browser compatibility.",
      "Collaborated using Git and GitHub workflows, code reviews, and version control best practices.",
    ],
  },
];

// ==============================================================================
// ৮. সেরা প্রজেক্টসমূহ (Featured Projects) - Requirement 9
// ==============================================================================
// প্রতিটি প্রজেক্টে কার্ড ও "View Details" মোডালের সব প্রয়োজনীয় ডাটা রাখা আছে:
export const projects = [
  {
    id: "studiospace",
    title: "StudioSpace - Creative Studio Booking",
    type: "Full Stack Next.js App",
    shortDescription:
      "A modern creative space discovery and booking platform allowing creators to find, explore, and reserve sound stages, photo studios, and music suites.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    stack: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "Lucide Icons", "Vercel"],
    live: "https://studiospace-pearl.vercel.app/",
    github: "https://github.com/coderalif",
    description:
      "StudioSpace is a dedicated booking and management ecosystem for creative studios. Built with Next.js, it empowers photographers, musicians, and filmmakers to discover distinctive production spaces with real-time category filtering and intuitive reservation flows.",
    features: [
      "Dynamic studio discovery across Photo Studios, Sound Stages, Music Suites, and Art Workshops",
      "Interactive studio detail pages with pricing, amenities, and booking calendar",
      "Studio listing management dashboard for hosts and creative creators",
      "Mobile-optimized responsive layouts with dark and light aesthetic modes",
    ],
    challenges:
      "Structuring multi-category dynamic filters and smooth server-rendered routes without layout shift. Solved by leveraging Next.js App Router streaming, caching layers, and responsive UI components.",
    futurePlans:
      "Incorporate integrated online payment checkout (Stripe / Local MFS), real-time chat between hosts and creators, and interactive 360-degree virtual studio tours.",
  },
  {
    id: "salonbook",
    title: "SalonBook - Salon Appointment Platform",
    type: "Full Stack Next.js & Stripe",
    shortDescription:
      "A role-based salon appointment booking platform with conflict-free time-slot scheduling, Stripe Checkout webhooks, and an admin revenue dashboard.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    stack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Stripe", "JWT"],
    live: "https://salonbooks.vercel.app",
    github: "https://github.com/coderalif/-SalonBook",
    description:
      "SalonBook is a full-stack salon appointment booking platform enabling customers to browse services, book conflict-free slots, and pay securely online via Stripe Checkout, while admins manage services, appointments, and customer accounts.",
    features: [
      "Conflict-free appointment scheduling with duplicate time-slot prevention",
      "Stripe Checkout integration with verified webhook to mark appointments as paid",
      "JWT authentication, bcrypt password hashing, Google Sign-In, and role-based access",
      "Admin dashboard for service CRUD, booking confirmation/cancellation, and revenue analytics",
    ],
    challenges:
      "Preventing double-booking race conditions and securely verifying asynchronous Stripe payment states. Solved using server-side slot conflict checks and signature-verified Stripe webhooks.",
    futurePlans:
      "Add SMS/WhatsApp appointment reminders, staff-specific availability calendars, and automated loyalty discount coupons.",
  },
  {
    id: "greenbasket",
    title: "GreenBasket - Smart Grocery Marketplace",
    type: "Full Stack MERN + Gemini AI",
    shortDescription:
      "An online grocery marketplace & delivery platform featuring a Gemini AI shopping assistant, SSLCommerz checkout, and 3 role-based Recharts dashboards.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "SSLCommerz", "Recharts"],
    live: "https://greenbasket-client-o1.vercel.app",
    github: "https://github.com/coderalif/greenbasket-client",
    description:
      "GreenBasket connects customers with local grocery stores through a full-stack marketplace featuring debounced catalog search, multi-role dashboards (Customer, Store Manager, Admin), SSLCommerz & COD checkout, and an integrated Google Gemini AI grocery assistant.",
    features: [
      "Google Gemini AI shopping assistant recommending in-stock catalog items and meal bundles",
      "Three role-specific dashboards with Recharts analytics for Customers, Store Managers, and Admins",
      "2-step checkout supporting SSLCommerz online payments and Cash on Delivery with order tracking",
      "JWT + Firebase Google authentication with reload-safe protected routes and ImgBB image uploads",
    ],
    challenges:
      "Isolating store manager inventory scopes while keeping catalog filtering fast. Solved with server-backed pagination, debounced search, and strict role-based API middleware.",
    futurePlans:
      "Add real-time delivery rider GPS tracking via WebSockets, scheduled recurring grocery baskets, and automated low-stock alerts.",
  },
  {
    id: "saas-analytics",
    title: "SaaS Analytics Dashboard",
    type: "Full Stack MERN App",
    shortDescription:
      "A high-performance enterprise admin dashboard with real-time KPI metrics, role-based data views, server-side filtering, and data visualization.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Recharts"],
    live: developer.portfolio,
    github: developer.github,
    description:
      "A complete full-stack analytics platform built to give SaaS founders instant visibility into customer churn, MRR, user activity, and conversion rates with interactive visual charts.",
    features: [
      "Real-time analytics graphs and KPI summary indicators",
      "Dynamic filtering by date ranges, user tiers, and geographic segments",
      "Role-based authentication (Admin vs. Member access)",
      "Dark and light theme toggles with smooth transition states",
    ],
    challenges:
      "Handling large datasets without frontend lag was the primary challenge. Solved it by implementing server-side pagination, indexing MongoDB queries, and debouncing client search inputs.",
    futurePlans:
      "Add automated CSV export reports, WebSocket-powered live user tracking, and integration with Stripe webhooks for instant revenue synchronization.",
  },
  {
    id: "developer-portfolio",
    title: "Developer Portfolio System",
    type: "Portfolio Website",
    shortDescription:
      "A high-performance personal portfolio with interactive animations, accessible components, SEO metadata, and responsive showcase flows.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    stack: ["React.js", "Vite", "Framer Motion", "Tailwind CSS", "React Icons"],
    live: developer.portfolio,
    github: "https://github.com/coderalif/alif-portfolio",
    description:
      "A modern, responsive portfolio engineered with React and Vite. Features silky smooth entrance animations, dark/light theme switching, and modular architectural components.",
    features: [
      "Ultra-fast loading speed with Vite build optimization",
      "Framer Motion interactive cards and modal dialogues",
      "100% responsive design tested across all screen viewports",
      "Accessible contact pathways and direct resume download trigger",
    ],
    challenges:
      "Balancing complex animations with top-tier mobile performance. Optimized Framer Motion layout animations by utilizing CSS hardware acceleration and reducing unnecessary re-renders.",
    futurePlans:
      "Incorporate an integrated blog section powered by Markdown / MDX, GitHub activity commit heatmaps, and multi-language support (English & Bengali).",
  },
  {
    id: "commerce-api",
    title: "Commerce API & Store Platform",
    type: "Full Stack Backend & Web",
    shortDescription:
      "Robust REST API and shopping interface for products, carts, orders, and secure payment processing with scalable database structure.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS", "Docker"],
    live: developer.portfolio,
    github: developer.github,
    description:
      "A scalable e-commerce infrastructure supporting full product catalog management, persistent cart state, order workflows, and role-protected administrator endpoints.",
    features: [
      "JWT-authenticated user accounts and bcrypt password encryption",
      "Order status pipeline (Pending, Shipped, Delivered, Canceled)",
      "Product search, categorization, and stock inventory tracking",
      "Protected routes for customer dashboards and store administrators",
    ],
    challenges:
      "Ensuring transactional safety for inventory depletion during simultaneous orders. Handled through database schema atomic updates and robust error-handling middleware.",
    futurePlans:
      "Integrate SSLCommerz / bKash payment gateway for local transactions, Redis caching for hot product listings, and email notification webhooks.",
  },
];

// ==============================================================================
// ৯. প্রোগ্রামিং জার্নি (Programming Journey) - Requirement 5
// ==============================================================================
export const journey = [
  {
    icon: FiCode,
    title: "Started With Frontend Interfaces",
    text: "Discovered web development through HTML, CSS, and modern JavaScript. Focused on building responsive, user-friendly layouts and learning how design aesthetics influence user trust.",
  },
  {
    icon: FiCpu,
    title: "Bridged Hardware With Software",
    text: "Studying Electronics Technology gave me deep appreciation for how computing systems work from the silicon level up to high-level web APIs and asynchronous networking.",
  },
  {
    icon: FiServer,
    title: "Expanded Into Full Stack Engineering",
    text: "Advanced into Node.js, Express, MongoDB, and MySQL. Learned to architect resilient backend services, design relational and NoSQL schemas, and secure API endpoints.",
  },
  {
    icon: FiGithub,
    title: "Focused On Production Standards",
    text: "Today I focus on writing clean, modular code, optimizing web performance, adhering to clean architecture patterns, and shipping dependable products.",
  },
];
