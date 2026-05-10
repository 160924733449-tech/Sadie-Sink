"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

interface StorySceneProps {
  data: {
    id: number;
    image: string;
    heading: string;
    subtitle: string;
  };
}

export default function StoryScene({ data }: StorySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // ─── Smoother Easing via Spring Physics ───
  // Raw scroll values mapped to 0–1, then smoothed with a spring
  const rawOpacity = useTransform(
    scrollYProgress,
    [0, 0.45],
    [0, 1]
  );
  const opacity = useSpring(rawOpacity, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  // ─── Slide-In with Smooth Spring ───
  const rawImageX = useTransform(
    scrollYProgress,
    [0, 0.45],
    [-80, 0]
  );
  const imageX = useSpring(rawImageX, {
    stiffness: 80,
    damping: 22,
    restDelta: 0.5,
  });

  const rawTextX = useTransform(
    scrollYProgress,
    [0, 0.45],
    [80, 0]
  );
  const textX = useSpring(rawTextX, {
    stiffness: 80,
    damping: 22,
    restDelta: 0.5,
  });

  // ─── Subtle Scale for Depth ───
  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.45],
    [0.95, 1]
  );
  const scale = useSpring(rawScale, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  // ─── Subtitle Line Width Animation ───
  const lineWidth = useTransform(
    scrollYProgress,
    [0.15, 0.35],
    [0, 48]
  );
  const smoothLineWidth = useSpring(lineWidth, {
    stiffness: 100,
    damping: 20,
  });

  return (
    <section ref={containerRef} className="story-section relative w-full h-[100vh]">
      {/* The "Stage" — Sticky viewport lock */}
      <div className="sticky top-0 w-full h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden px-4 md:px-12 gap-10">

        {/* Left Side: Image */}
        <motion.div
          style={{ opacity, x: imageX, scale }}
          className="scene-image-wrapper gpu-layer relative w-full md:w-1/2 h-[45vh] md:h-[70vh] max-w-2xl"
        >
          <Image
            src={data.image}
            alt={data.heading}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="editorial-image object-cover rounded-sm"
            priority={data.id <= 2}
          />
        </motion.div>

        {/* Right Side: Typography */}
        <motion.div
          style={{ opacity, x: textX }}
          className="gpu-layer flex flex-col w-full md:w-1/2 max-w-xl text-center md:text-left"
        >
          {/* Subtitle with animated line */}
          <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
            <motion.span
              className="h-px bg-[#A1D6E2] block"
              style={{ width: smoothLineWidth }}
            />
            <h3 className="display-text font-[family-name:var(--font-montserrat)] text-sm md:text-xs font-medium tracking-[0.3em] uppercase text-gray-500">
              {data.subtitle}
            </h3>
          </div>

          {/* Heading */}
          <h2 className="display-text font-[family-name:var(--font-playfair)] font-black italic text-5xl md:text-7xl lg:text-8xl text-[#E2725B] leading-none">
            {data.heading}
          </h2>
        </motion.div>

      </div>
    </section>
  );
}