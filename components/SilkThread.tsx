"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function SilkThread() {
  // Track vertical scroll progress across the entire page
  const { scrollYProgress } = useScroll();

  // Silky-smooth physics-based scaling
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.0005,
  });

  return (
    <div className="fixed right-4 top-0 bottom-0 w-px z-50 flex flex-col items-center py-10 pointer-events-none md:right-10">
      {/* Background Track (Faint) */}
      <div className="absolute top-10 bottom-10 w-px bg-gray-300/20"></div>

      {/* The Silk Thread (Animated) */}
      <motion.div
        className="silk-thread absolute top-10 w-px bg-[#D4AF37] origin-top"
        style={{
          scaleY,
          bottom: "2.5rem",
        }}
      >
        {/* Aqua Glow Anchor Point */}
        <div className="absolute -bottom-2 -left-[3px] w-[7px] h-[7px] rounded-full bg-[var(--color-aqua)] shadow-[0_0_10px_var(--color-aqua),0_0_20px_var(--color-aqua)/0.3]" />
      </motion.div>
    </div>
  );
}