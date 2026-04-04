"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio object only on the client side
  useEffect(() => {
    // Looks for a file named "city-ambient.mp3" in your public folder
    audioRef.current = new Audio("/city-ambient.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4; // Keep it subtle
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.error("Audio playback failed:", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button
      onClick={toggleAudio}
      className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[var(--color-terracotta)] shadow-lg transition-all hover:bg-white/20 hover:scale-105"
      aria-label="Toggle ambient audio"
    >
      {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
    </button>
  );
}