"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import StoryScene from "@/components/StoryScene";
import SilkThread from "@/components/SilkThread";
import { STORY_DATA } from "@/data/storyData";

export default function Home() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Scroll to Top on Refresh
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleStartExperience = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0;
      audioRef.current
        .play()
        .catch((e) => console.log("Audio playback blocked:", e));

      let vol = 0;
      const fadeIn = setInterval(() => {
        if (vol < 0.4) {
          vol += 0.02;
          if (audioRef.current) audioRef.current.volume = Math.min(vol, 0.4);
        } else {
          clearInterval(fadeIn);
        }
      }, 100);
    }
    setHasStarted(true);
  };

  return (
    <main className="relative w-full min-h-screen bg-[#F9F6F0]">
      {/* Background Audio */}
      <audio ref={audioRef} src="/city-ambient.mp3" loop />

      {/* ─── LAYER 1: THE INTRO (Animated Curtain) ─── */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            key="intro-curtain"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{
              duration: 1.4,
              ease: [0.76, 0, 0.24, 1], // Custom cubic-bezier — fast start, silky deceleration
            }}
            className="intro-curtain fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F9F6F0]"
          >
            {/* Intro Background Image */}
            <div className="absolute inset-0 opacity-20">
              <Image
                src="/intro.png"
                alt="Intro Background"
                fill
                sizes="100vw"
                className="editorial-image object-cover grayscale-[15%]"
                priority
              />
            </div>

            {/* Intro Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              className="z-10 text-center px-6"
            >
              <h1 className="display-text text-5xl md:text-8xl font-light text-[#E2725B] mb-4 tracking-[0.25em] uppercase">
                Sadie Sink
              </h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                className="w-20 h-[1px] bg-[#A1D6E2] mx-auto mb-12 origin-center"
              />

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.6, delay: 1.2 } }}
                onClick={handleStartExperience}
                whileHover={{ scale: 1.03, backgroundColor: "#E2725B", color: "#F9F6F0" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="px-14 py-5 border border-[#E2725B]/40 text-[#E2725B] text-[10px] md:text-xs tracking-[0.5em] uppercase shadow-sm"
              >
                The Collection
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── LAYER 2: THE MAIN CONTENT (Revealed underneath) ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: hasStarted ? 1 : 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="relative w-full"
      >
        <SilkThread />
        {STORY_DATA.map((scene) => (
          <StoryScene key={scene.id} data={scene} />
        ))}

        {/* ─── GLASSMORPHISM AUDIO BUTTON ─── */}
        <motion.button
          onClick={toggleMute}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: hasStarted ? 1 : 0, y: hasStarted ? 0 : 20 }}
          transition={{ duration: 0.3, delay: 0.8, ease: "easeOut" }}
          whileHover={{ scale: 1.15, boxShadow: "0 0 20px rgba(226, 114, 91, 0.35)", transition: { duration: 0.15 } }}
          whileTap={{ scale: 0.9, transition: { duration: 0.1 } }}
          className={`audio-btn fixed bottom-6 left-6 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#E2725B] shadow-lg cursor-pointer ${
            !hasStarted ? "pointer-events-none" : ""
          }`}
          aria-label="Toggle ambient audio"
        >
          {isMuted ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>
              <line x1="22" y1="9" x2="16" y2="15"/>
              <line x1="16" y1="9" x2="22" y2="15"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
              <path d="M16 9a5 5 0 0 1 0 6"></path>
              <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
            </svg>
          )}
        </motion.button>
      </motion.div>
    </main>
  );
}