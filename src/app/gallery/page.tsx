"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Navbar from "../components/Navbar";
import CircularText from "../../components/CircularText";
import ElectricBorder from "../../components/ElectricBorder"; // ✅ pastikan path sesuai

export default function GalleryPage() {
  const { theme } = useTheme();

  const images = [
    { src: "/gallery/project1.jpg", title: "Landing Page Modern" },
    { src: "/gallery/project2.jpg", title: "Dashboard Admin" },
    { src: "/gallery/project3.jpg", title: "Mobile App UI" },
    { src: "/gallery/project4.jpg", title: "FoodCare App" },
    { src: "/gallery/project5.jpg", title: "Study Tracker" },
    { src: "/gallery/project6.jpg", title: "Portfolio Website" },
  ];

  // ✅ Tentukan warna sesuai tema
  const borderColor = theme === "dark" ? "#ec4899" : "#06b6d4"; // pink untuk dark, cyan untuk light

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-cyan-50 dark:from-black dark:to-gray-900 transition-colors duration-500 relative">
      <Navbar />

      {/* ✅ Circular Text pojok kanan atas */}
      <div className="fixed top-6 right-6 z-50">
        <CircularText
          text="WELCOME*MY*GALLERY*"
          onHover="speedUp"
          spinDuration={20}
          className="w-28 h-28 text-gray-900 dark:text-white"
        />
      </div>

      {/* Hero */}
      <section className="pt-28 pb-12 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Gallery
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Koleksi hasil karya dan project yang pernah saya kerjakan, mulai dari
          web app, UI/UX design, hingga eksperimen kreatif.
        </motion.p>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 md:px-16 lg:px-32 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <ElectricBorder
                color={borderColor} // ✅ warna sesuai tema
                speed={1}
                chaos={0.5}
                thickness={2}
                style={{ borderRadius: 16 }}
              >
                <div className="relative group overflow-hidden rounded-2xl">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <p className="text-white font-semibold text-lg">
                      {img.title}
                    </p>
                  </div>
                </div>
              </ElectricBorder>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
