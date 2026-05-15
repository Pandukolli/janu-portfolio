"use client";

import { personalInfo } from "@/data";
import { Mail, ArrowRight } from "lucide-react";
import { LinkedInIcon } from "./Icons";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6 pt-24 pb-12 z-10">

      {/* Giant Background Text - Permanent Cinematic Identity */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center font-display font-black text-transparent leading-[0.7] tracking-tighter"
        >
          <span
            className="text-[25vw] uppercase"
            style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.98)" }}
          >
            JHANSI
          </span>
          <span
            className="text-[25vw] uppercase"
            style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.4)" }}
          >
            RANI
          </span>
        </motion.div>
      </div>

      <div className="max-w-4xl w-full relative z-10 flex flex-col items-center text-center">
        {/* Centered Circular B&W Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring", damping: 12 }}
          className="relative mb-12"
        >
          {/* Decorative Ring */}
          <div className="absolute -inset-6 border-2 border-white/5 rounded-full" />
          <div className="absolute -inset-10 border border-primary/10 rounded-full animate-[spin_20s_linear_infinite]" />

          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-[0_0_80px_rgba(34,197,94,0.1)] border-4 border-white/10">
            <Image
              src="/janamaa.jpeg"
              alt={personalInfo.name}
              fill
              className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
              style={{ objectPosition: "50% 20%" }}
              sizes="(max-width: 768px) 192px, 256px"
              priority
            />
          </div>

          {/* Floating Availability Tag */}
          <div className="absolute -bottom-2 -right-2 bg-primary text-background px-3 py-1 rounded-full text-[9px] font-mono font-black uppercase tracking-widest shadow-xl">
            Available
          </div>
        </motion.div>

        {/* Content Below Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black mb-6 leading-none uppercase tracking-tight">
            Backend <span className="text-primary">Engineer</span>
          </h1>

          <p className="text-base md:text-lg text-foreground/50 mb-10 max-w-2xl leading-relaxed font-medium">
            {personalInfo.summary}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-3 bg-primary text-background px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl shadow-primary/20 transition-all"
            >
              <Mail size={18} />
              Work Together
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={`https://${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-border px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest text-foreground hover:bg-white/5 transition-all"
            >
              <LinkedInIcon size={18} />
              LinkedIn
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Atmospheric Mist/Background Ambience */}
      <div className="absolute inset-0 pointer-events-none z-[-1] opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
      </div>
    </section>
  );
}
