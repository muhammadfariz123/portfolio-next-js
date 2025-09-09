"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, Globe } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

export default function Hero() {
  const [time, setTime] = useState("");
  const [location, setLocation] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString("id-ID", { hour12: false }));
    }, 1000);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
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
              "Unknown";
            setLocation(city);
          } catch (err) {
            setLocation("Unknown");
          }
        },
        () => setLocation("Unknown")
      );
    }

    return () => clearInterval(interval);
  }, []);

  const sections = [
    { id: "intro", label: "Introduction" },
    { id: "work", label: "Work Experience" },
    { id: "studies", label: "Studies" },
    { id: "skills", label: "Technical Skills" },
  ];

  return (
    <main className="min-h-screen flex bg-gradient-to-b from-white to-cyan-50 dark:from-black dark:to-gray-900 transition-colors duration-500">
      <Navbar />

      {/* Sidebar kiri */}
      <aside className="hidden md:flex flex-col w-56 px-6 py-70 border-r border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/50 backdrop-blur-md sticky top-0 h-screen">
        <nav className="space-y-4 text-sm font-medium text-gray-700 dark:text-gray-300">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="block hover:text-cyan-500 transition-colors duration-300"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Kolom tengah */}
      <div className="hidden lg:flex flex-col py-30 items-center w-80 px-6 py-12 border-r border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/40 backdrop-blur-md sticky top-0 h-screen">
        <div className="relative w-36 h-36 rounded-full overflow-hidden ring-4 ring-cyan-400/60 shadow-lg shadow-cyan-400/30">
          <Image
            src="/profile.jpg"
            alt="Profile"
            fill
            className="object-cover"
          />
        </div>

        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          {location || "Mendeteksi lokasi..."}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500">{time}</p>

        <div className="flex gap-2 mt-4">
          <span className="px-3 py-1 text-xs rounded-full bg-cyan-100 dark:bg-cyan-900 text-cyan-700 dark:text-cyan-300 font-medium">
            English
          </span>
          <span className="px-3 py-1 text-xs rounded-full bg-cyan-100 dark:bg-cyan-900 text-cyan-700 dark:text-cyan-300 font-medium">
            Bahasa
          </span>
        </div>
      </div>

      {/* Konten utama kanan */}
      <div className="flex-1 px-6 md:px-12 py-25 space-y-20">
        {/* Intro */}
        <motion.section
          id="intro"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent leading-tight">
            Muhammad Fariz Nur Hidayat
          </h1>
          <h2 className="text-xl font-medium text-cyan-600 dark:text-cyan-400 mt-2 tracking-wide">
            Front-End Developer
          </h2>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed">
            Saya membangun antarmuka modern, intuitif, dan menarik dengan fokus
            pada <span className="font-semibold text-cyan-500">React</span>,{" "}
            <span className="font-semibold text-cyan-500">Next.js</span>, dan
            desain responsif.
          </p>

          <div className="flex gap-3 mt-6">
            <a
              href="https://github.com/"
              target="_blank"
              className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-500 hover:text-white shadow-md transition"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-500 hover:text-white shadow-md transition"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:email@example.com"
              className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-500 hover:text-white shadow-md transition"
            >
              <Mail size={20} />
            </a>
            <a
              href="#"
              className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-500 hover:text-white shadow-md transition"
            >
              <Globe size={20} />
            </a>
          </div>
        </motion.section>

        {/* Work Experience */}
        <motion.section
          id="work"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-10">
            Work Experience
          </h2>

          <div className="space-y-12">
            {/* PT Seven Inch */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative border-l-2 border-cyan-400 pl-6 bg-white/70 dark:bg-gray-800/50 backdrop-blur-lg rounded-xl shadow-md hover:shadow-cyan-400/40 transition-all p-6"
            >
              <div className="absolute -left-[10px] top-6 w-4 h-4 bg-cyan-400 rounded-full shadow-md"></div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                PT Seven Inch
              </h3>
              <p className="text-cyan-500 font-medium text-lg">
                Web Developer Intern
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                2025 – Present
              </p>

              <ul className="mt-4 space-y-2">
                {[
                  "Mengembangkan aplikasi berbasis Laravel untuk sistem backend & API.",
                  "Membangun antarmuka modern dengan Next.js & Tailwind CSS.",
                  "Berkolaborasi dengan tim dalam merancang alur kerja front-end & back-end.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <span className="mt-1 w-2 h-2 rounded-full bg-cyan-400"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 overflow-hidden rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 group relative">
                <img
                  src="/projects/project1.png"
                  alt="PT Seven Inch Project"
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            {/* Freelance */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative border-l-2 border-cyan-400 pl-6 bg-white/70 dark:bg-gray-800/50 backdrop-blur-lg rounded-xl shadow-md hover:shadow-cyan-400/40 transition-all p-6"
            >
              <div className="absolute -left-[10px] top-6 w-4 h-4 bg-cyan-400 rounded-full shadow-md"></div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Freelance Projects
              </h3>
              <p className="text-cyan-500 font-medium text-lg">
                Front-End Developer
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                2023 – 2024
              </p>

              <ul className="mt-4 space-y-2">
                {[
                  "Membuat landing page modern untuk UMKM dengan React & Tailwind CSS.",
                  "Mengoptimalkan performa website sehingga load time lebih cepat hingga 40%.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <span className="mt-1 w-2 h-2 rounded-full bg-cyan-400"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
