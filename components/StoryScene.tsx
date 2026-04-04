"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
  // Container height set to 120vh to eliminate dead scrolling space
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"], 
  });

  // Smooth Fade-In: Hits 100% at 35% scroll, holds until 75%
  const opacity = useTransform(scrollYProgress, [0, 0.50, 0.50, 1], [0, 1, 1, 0]);

  // Gentle slide inward alongside the opacity
  const imageX = useTransform(scrollYProgress, [0, 0.50, 0.50, 1], ["-15vw", "0vw", "0vw", "-15vw"]);
  const textX = useTransform(scrollYProgress, [0, 0.50, 0.50, 1], ["15vw", "0vw", "0vw", "15vw"]);

  return (
    <section ref={containerRef} className="relative w-full h-[120vh]">
      {/* The "Stage" */}
      <div className="sticky top-0 w-full h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden px-4 md:px-12 gap-10">
        
        {/* Left Side: Image */}
        <motion.div 
          style={{ opacity, x: imageX }}
          className="relative w-full md:w-1/2 h-[45vh] md:h-[70vh] max-w-2xl"
        >
          <Image 
            src={data.image}
            alt={data.heading}
            fill
            className="object-cover rounded-sm"
            priority={data.id === 1} 
          />
        </motion.div>

        {/* Right Side: Typography */}
        <motion.div 
          style={{ opacity, x: textX }}
          className="flex flex-col w-full md:w-1/2 max-w-xl text-center md:text-left"
        >
          <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
            <span className="w-12 h-px bg-[#A1D6E2] block" />
            <h3 className="font-[family-name:var(--font-montserrat)] text-sm md:text-xs font-medium tracking-[0.3em] uppercase text-gray-500">
              {data.subtitle}
            </h3>
          </div>
          
          <h2 className="font-[family-name:var(--font-playfair)] font-black italic text-5xl md:text-7xl lg:text-8xl text-[#E2725B] leading-none">
            {data.heading}
          </h2>
        </motion.div>

      </div>
    </section>
  );
}