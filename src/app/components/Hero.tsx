"use client";

import { usePathname } from "next/navigation";
import ProfileCard from "../../components/ProfileCard";
import BlurText from "../../components/BlurText";
import RippleGrid from "../../components/RippleGrid";

export default function Hero() {
  const pathname = usePathname();

  const handleAnimationComplete = () => {
    console.log("Animation completed!");
  };

  return (
    <section
      key={pathname} // ✅ ini bikin re-render setiap ganti halaman
      id="home"
      className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 pt-28 
      transition-colors duration-500 animate-fadeIn overflow-hidden 
      bg-white dark:bg-black" // ✅ ikut theme
    >
      {/* Background RippleGrid */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <RippleGrid
          enableRainbow={false}
          gridColor="#22D3EE"
          rippleIntensity={0.05}
          gridSize={10}
          gridThickness={15}
          mouseInteraction={true}
          mouseInteractionRadius={1.2}
          opacity={0.8}
        />
      </div>

      {/* Konten utama */}
      <div className="relative flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mx-auto z-10 gap-12 md:gap-16 lg:gap-20">
        {/* Kolom kiri → Teks */}
        <div className="text-center md:text-left flex-1">
          {/* Badge */}
          <span className="inline-block px-4 py-1 text-sm bg-gray-200/70 dark:bg-gray-800/70 text-cyan-600 dark:text-cyan-400 rounded-full mb-6 shadow-[0_0_15px_rgba(34,211,238,0.4)] cursor-target">
            Portfolio Fariz • Featured Work
          </span>

          {/* Heading */}
          <BlurText
            text="Membangun jembatan antara desain dan kode"
            delay={600}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight 
             text-gray-900 dark:text-white max-w-2xl 
             drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] mx-auto md:mx-0 cursor-target"
          />

          {/* Tombol */}
          <div className="mt-8 sm:mt-10 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="/CV.pdf"
              download
              className="cursor-target px-6 py-3 rounded-lg border border-cyan-500 text-cyan-600 dark:text-cyan-400 font-semibold 
                hover:bg-white hover:text-black transition shadow-[0_0_15px_rgba(34,211,238,0.5)]"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Kolom kanan → Profile Card */}
        <div className="flex-1 flex justify-center md:justify-end">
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
            onContactClick={() => alert("Terima kasih sudah menghubungi Fariz!")}
          />
        </div>
      </div>
    </section>
  );
}
