"use client";

import React from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-12 md:py-16 px-6 max-w-7xl mx-auto relative ${className}`}>

      <Reveal>
        <div className="flex items-center gap-6 mb-8">

          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-primary uppercase tracking-[0.4em] mb-2 ml-1">Section</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-foreground uppercase tracking-tight">
              {title}
            </h2>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-border/50 to-transparent mt-8" />
        </div>
      </Reveal>
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}
