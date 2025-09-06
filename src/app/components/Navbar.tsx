"use client";

import { Sun, Moon, Home, User, Grid, BookOpen, Image } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const navItems = [
    { href: "/about", label: "About", icon: <User size={18} /> },
    { href: "/work", label: "Work", icon: <Grid size={18} /> },
    { href: "/blog", label: "Blog", icon: <BookOpen size={18} /> },
    { href: "/gallery", label: "Gallery", icon: <Image size={18} /> },
  ];

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
 <div className="relative flex items-center px-2 py-2 md:px-6 md:py-3 rounded-full bg-white/20 dark:bg-black/30 border border-white/40 dark:border-white/20 backdrop-blur-xl shadow-lg text-gray-900 dark:text-gray-200 overflow-hidden">
        {/* Efek glow shimmer */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute inset-0 w-[200%] animate-[shimmer_3s_linear_infinite] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </div>

        {/* Tombol Home */}
        <div className="relative flex items-center border-r-2 border-white/40 dark:border-white/20 pr-2 md:pr-4">
          <a
            href="/"
            className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
              pathname === "/"
                ? "bg-cyan-400 text-black scale-105 shadow-lg shadow-cyan-400/50"
                : "hover:bg-cyan-400/20 hover:text-cyan-400"
            }`}
          >
            <Home size={20} />
          </a>
        </div>

        {/* Menu Tengah */}
        <div className="relative flex items-center gap-1 md:gap-2 px-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                pathname === item.href
                  ? "bg-cyan-400/20 text-cyan-400 scale-105 shadow-md shadow-cyan-400/30"
                  : "hover:bg-cyan-400/10 hover:text-cyan-400"
              }`}
            >
              {item.icon}
              <span className="hidden sm:block">{item.label}</span>
            </a>
          ))}
        </div>

        {/* Tombol Theme */}
        <div className="relative flex items-center border-l-2 border-white/40 dark:border-white/20 pl-2 md:pl-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${
              theme === "dark"
                ? "bg-yellow-400 text-black scale-105 shadow-lg shadow-yellow-400/40"
                : "bg-cyan-400 text-black scale-105 shadow-lg shadow-cyan-400/40"
            }`}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>

      {/* Animasi shimmer */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(50%);
          }
        }
      `}</style>
    </nav>
  );
}
