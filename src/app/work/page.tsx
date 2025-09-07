"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, Rocket } from "lucide-react";
import Navbar from "../components/Navbar";

export default function WorkPage() {
  const experiences = [
    {
      role: "Web Developer Intern",
      company: "PT Seven Inch",
      period: "2025 - Present",
      description:
        "Mengembangkan aplikasi berbasis web menggunakan Laravel, React, dan integrasi API eksternal. Fokus pada optimalisasi performa dan UI modern.",
      icon: <Code2 className="text-cyan-400" size={20} />,
    },
    {
      role: "Freelance Front-End Developer",
      company: "Remote Project",
      period: "2024 - 2025",
      description:
        "Mengerjakan landing page, dashboard admin, dan aplikasi progres belajar berbasis Next.js + Firebase.",
      icon: <Rocket className="text-purple-400" size={20} />,
    },
  ];

  const projects = [
    {
      title: "FoodCare App",
      desc: "Aplikasi berbasis SDGs (Zero Hunger) untuk distribusi makanan, donasi, dan pencegahan food waste.",
      tech: ["Next.js", "TailwindCSS", "Firebase"],
    },
    {
      title: "Study Tracker",
      desc: "Website progress belajar dengan fitur AI rekomendasi materi, filter kategori, dan export laporan PDF.",
      tech: ["React", "Firestore", "Node.js"],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-cyan-50 dark:from-black dark:to-gray-900 transition-colors duration-500 relative">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-12 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Work Experience
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Perjalanan profesional saya di bidang pengembangan web, membangun
          produk digital yang berdampak.
        </motion.p>
      </section>

      {/* Timeline Experience */}
      <section className="px-6 md:px-16 lg:px-32">
        <div className="relative border-l-2 border-cyan-400/40 dark:border-cyan-400/20">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="mb-10 ml-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <span className="absolute -left-4 flex items-center justify-center w-8 h-8 rounded-full bg-cyan-400/20 text-cyan-500">
                {exp.icon}
              </span>
              <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-md hover:shadow-cyan-400/20 transition">
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                  {exp.role}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {exp.company} • {exp.period}
                </p>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Highlight Projects */}
      <section className="px-6 md:px-16 lg:px-32 py-16">
        <motion.h2
          className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Highlight Projects
        </motion.h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-cyan-400/20 transition"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {p.title}
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs rounded-full bg-cyan-100 text-cyan-600 dark:bg-cyan-600/20 dark:text-cyan-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
