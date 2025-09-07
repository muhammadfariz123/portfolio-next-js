"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, Globe } from "lucide-react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

// ✅ Skill icons
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiFirebase,
  SiGit,
  SiGithub,
} from "react-icons/si";

export default function AboutPage() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(new Date().toLocaleTimeString("id-ID"));
    const interval = setInterval(
      () => setTime(new Date().toLocaleTimeString("id-ID")),
      1000
    );
    return () => clearInterval(interval);
  }, []);

  const sections = [
    { id: "intro", label: "Introduction" },
    { id: "work", label: "Work Experience" },
    { id: "studies", label: "Studies" },
    { id: "skills", label: "Technical Skills" },
  ];

  const skills = [
    { icon: <SiHtml5 className="text-orange-500" />, name: "HTML5" },
    { icon: <SiCss3 className="text-blue-500" />, name: "CSS3" },
    { icon: <SiJavascript className="text-yellow-400" />, name: "JavaScript" },
    { icon: <SiReact className="text-cyan-400" />, name: "React" },
    { icon: <SiNextdotjs className="text-gray-900 dark:text-white" />, name: "Next.js" },
    { icon: <SiTailwindcss className="text-sky-400" />, name: "TailwindCSS" },
    { icon: <SiNodedotjs className="text-green-500" />, name: "Node.js" },
    { icon: <SiFirebase className="text-yellow-500" />, name: "Firebase" },
    { icon: <SiGit className="text-red-500" />, name: "Git" },
    { icon: <SiGithub className="text-gray-800 dark:text-white" />, name: "GitHub" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-cyan-50 dark:from-black dark:to-gray-900 transition-colors duration-500 flex relative">
      {/* ✅ Navbar */}
      <Navbar />

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 px-6 py-12 border-r border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/50 backdrop-blur-md sticky top-0 h-screen">
        <div className="flex flex-col items-center text-center">
          <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-cyan-400/40">
            <Image src="/profile.jpg" alt="Profile" fill className="object-cover" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">
            Muhammad Fariz Nur Hidayat
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Front-End Developer</p>
          <p className="text-xs mt-1 text-gray-500 dark:text-gray-500">Asia/Jakarta</p>
          <p className="text-xs text-gray-500 dark:text-gray-500">{time}</p>

          {/* Socials */}
          <div className="flex gap-3 mt-4">
            <a href="https://github.com/" target="_blank" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-400 hover:text-white transition">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/" target="_blank" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-400 hover:text-white transition">
              <Linkedin size={18} />
            </a>
            <a href="mailto:email@example.com" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-400 hover:text-white transition">
              <Mail size={18} />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-cyan-400 hover:text-white transition">
              <Globe size={18} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-10 space-y-4 text-sm font-medium text-gray-700 dark:text-gray-300">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="block hover:text-cyan-500 transition">
              {s.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <div className="flex-1 px-6 md:px-12 py-12 pt-28 space-y-20">
        {/* Intro */}
        <motion.section
          id="intro"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            About Me
          </h1>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-2xl">
            Saya Fariz, seorang Front-End Developer yang bersemangat membangun
            antarmuka modern, intuitif, dan menarik. Berfokus pada React,
            Next.js, dan desain yang responsif.
          </p>
        </motion.section>

        {/* Work Experience */}
        <motion.section
          id="work"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Work Experience
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition">
              <h3 className="font-bold">Web Developer Intern</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                PT Seven Inch • 2025 - Present
              </p>
              <p className="text-gray-700 dark:text-gray-300 mt-2">
                Mengerjakan pengembangan web Fullstack menggunakan Laravel.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition">
              <h3 className="font-bold">Freelance Frontend Developer</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                2023 - 2025
              </p>
              <p className="text-gray-700 dark:text-gray-300 mt-2">
                Membuat website portfolio, e-commerce, dan sistem manajemen
                untuk berbagai klien.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Studies */}
        <motion.section
          id="studies"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Studies
          </h2>
          <div className="p-6 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 dark:from-cyan-500/20 dark:to-blue-500/20 border border-cyan-500/30 shadow-md">
            <p className="text-gray-700 dark:text-gray-300">
              <span className="font-bold">Telkom University Purwokerto</span> – Informatika
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              2022 - Present
            </p>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Technical Skills
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {skills.map((s, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center p-4 rounded-lg bg-white dark:bg-gray-800 shadow hover:shadow-xl transition"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl">{s.icon}</div>
                <p className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {s.name}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}
