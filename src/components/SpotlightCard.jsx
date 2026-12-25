/**
 * ==============================================================================
 * 💎 3D TILT + CURSOR SPOTLIGHT CARD
 * ==============================================================================
 * ফাইল লোকেশন: src/components/SpotlightCard.jsx
 * কাজ:
 *  - মাউস হোভারে কার্ডে স্মুথ 3D পার্সপেক্টিভ টিল্ট (rotateX / rotateY)
 *  - কার্সরের সাথে কার্ডের সারফেসে ডায়নামিক রেডিয়াল স্পটলাইট গ্লো
 * ==============================================================================
 */

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export default function SpotlightCard({
  children,
  className = "",
  initial,
  whileInView,
  viewport,
  transition,
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 24 });

  const handleMouseMove = (event) => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rotateX.set(((y - centerY) / centerY) * -4.5);
    rotateY.set(((x - centerX) / centerX) * 4.5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(45, 212, 191, 0.14), transparent 75%)`;

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={`relative ${className}`}
    >
      {/* কার্সর ফলোয়িং স্পটলাইট লেয়ার */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />
      {children}
    </motion.article>
  );
}
