"use client";

import { useState, useEffect } from "react";
import { personalInfo } from "@/data";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Connect", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-display font-black text-xl text-primary tracking-tighter">
          JR<span className="text-foreground/20">.</span>
        </a>
        <div className="flex gap-4 md:gap-8 overflow-x-auto no-scrollbar py-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[9px] md:text-xs font-mono text-foreground/40 hover:text-primary transition-colors whitespace-nowrap uppercase tracking-[0.2em]"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
