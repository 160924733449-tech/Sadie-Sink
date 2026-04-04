import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import AudioToggle from "@/components/AudioToggle"; // <-- 1. Import it here

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["900"],
  style: ["italic"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Spider-Man: New Day",
  description: "A cinematic scroll-driven editorial experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        {/* Global Film Grain Overlay */}
        <div className="film-grain" />
        
        {/* Step 5: Floating Audio Toggle */}
        <AudioToggle />
        
        {children}
      </body>
    </html>
  );
}