"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ProfileCard from "../../components/ProfileCard";
import BlurText from "../../components/BlurText";
import RippleGrid from "../../components/RippleGrid";

export default function Hero() {
  const [time, setTime] = useState("");
  const [location, setLocation] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Update jam setiap detik
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString("id-ID", { hour12: false }));
    }, 1000);

    // Ambil lokasi pengguna
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();

            const city =
              data.address.city ||
              data.address.town ||
              data.address.village ||
              data.address.county ||
              null;

            setLocation(city);
          } catch (error) {
            console.error("Gagal mendapatkan nama kota:", error);
            setLocation(null);
          }
        },
        (err) => {
          console.log("User menolak izin lokasi atau lokasi tidak tersedia", err);
          setLocation(null);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setLocation(null);
    }

    return () => clearInterval(interval);
  }, []);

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

      {/* Waktu & Lokasi */}
      {location && (
        <div className="absolute top-6 left-4 sm:left-6 text-xs sm:text-sm text-gray-600 dark:text-gray-300 z-10">
          {location}
        </div>
      )}
      <div className="absolute top-6 right-4 sm:right-6 text-xs sm:text-sm text-gray-600 dark:text-gray-300 z-10">
        {time}
      </div>

      {/* Konten utama */}
      <div className="relative flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mx-auto z-10 gap-12 md:gap-16 lg:gap-20">
        {/* Kolom kiri → Teks */}
        <div className="text-center md:text-left flex-1">
          {/* Badge */}
          <span className=" inline-block px-4 py-1 text-sm bg-gray-200/70 dark:bg-gray-800/70 text-cyan-600 dark:text-cyan-400 rounded-full mb-6 shadow-[0_0_15px_rgba(34,211,238,0.4)] cursor-target">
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
                hover:bg-cyan-500 hover:text-white transition shadow-[0_0_15px_rgba(34,211,238,0.5)]"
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
