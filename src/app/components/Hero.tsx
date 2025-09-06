"use client";

import { useEffect, useState, } from "react";
import ProfileCard from "../../components/ProfileCard";
import BlurText from "../../components/BlurText";
export default function Hero() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date().toLocaleTimeString("id-ID"));
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString("id-ID"));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAnimationComplete = () => {
    console.log("Animation completed!");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 py-20 pt-28
      bg-[radial-gradient(circle_at_top,_#e0f7ff,_#ffffff)] 
      dark:bg-[radial-gradient(circle_at_top,_#0a192f,_#000000)]
      transition-colors duration-500 animate-fadeIn"
    >
      {/* Glow background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[400px] sm:w-[500px] md:w-[600px] h-[400px] sm:h-[500px] md:h-[600px] bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      {/* Waktu & Lokasi */}
      <div className="absolute top-6 left-4 sm:left-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
        Asia/Jakarta
      </div>
      <div className="absolute top-6 right-4 sm:right-6 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
        {time}
      </div>

      {/* Grid dua kolom */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-center w-full max-w-6xl mx-auto z-10">
        {/* Kolom kiri → Teks */}
        <div className="text-center md:text-left">
          {/* Badge */}
          <span
            className="inline-block px-4 py-1 text-sm bg-gray-200/80 dark:bg-gray-800/80 
            text-cyan-600 dark:text-cyan-400 rounded-full mb-6 
            shadow-[0_0_15px_rgba(34,211,238,0.4)]"
          >
            Portfolio Fariz • Featured Work
          </span>

          <BlurText
            text="Membangun jembatan antara desain dan kode"
            delay={300}
            animateBy="words"
            direction="top"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight 
             text-gray-900 dark:text-white max-w-2xl 
             drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] mx-auto md:mx-0"
          />

          {/* Deskripsi */}
          

          {/* Tombol */}
          <div className="mt-8 sm:mt-10 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="/CV.pdf"
              download
              className="px-6 py-3 rounded-lg border border-cyan-500 text-cyan-600 dark:text-cyan-400 font-semibold 
                hover:bg-cyan-500 hover:text-white transition shadow-[0_0_15px_rgba(34,211,238,0.5)]"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Kolom kanan → Profile Card */}
        <div className="flex justify-center md:justify-end">
          <ProfileCard
            name="Muhammad Fariz Nur Hidayat"
            title="Front-End Developer"
            handle="farizhidayat"
            status="Available for Work"
            contactText="Hire Me"
            avatarUrl="/profile.jpg"
            showUserInfo={true}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() =>
              alert("Terima kasih sudah menghubungi Fariz!")
            }
          />
        </div>
      </div>
    </section>
  );
}
