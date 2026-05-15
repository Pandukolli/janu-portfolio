"use client";

import { projects, achievements, education } from "@/data";
import Section from "./Section";
import Reveal from "./Reveal";
import { Users, Clock, GraduationCap, Trophy, Terminal, Code2, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, any> = {
  Users: Users,
  Clock: Clock,
};

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => {
          const Icon = iconMap[project.icon];
          return (
            <Reveal key={index}>
              <div className="p-6 rounded-2xl bg-[#0d0d0d] border border-border/40 hover:border-primary/30 transition-colors flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground">
                    {project.name}
                  </h3>
                </div>

                <p className="text-foreground/60 text-xs mb-6 leading-relaxed font-mono flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[9px] font-mono px-2 py-1 rounded bg-primary/5 border border-primary/10 text-primary/80 uppercase">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {achievements.map((item, index) => (
          <Reveal key={index}>
            <div className="p-6 rounded-2xl bg-muted/20 border border-border text-center">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mx-auto mb-3">
                <Trophy size={20} />
              </div>
              <div className="text-3xl font-display font-bold text-primary mb-1">
                {item.value}
              </div>
              <div className="text-[9px] font-mono text-foreground/40 uppercase tracking-widest leading-tight">
                {item.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <Reveal>
        <div className="p-6 md:p-8 rounded-3xl bg-muted/30 border border-border">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-lg">
              <GraduationCap size={32} />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row justify-between items-center gap-2 mb-2">
                <h3 className="text-xl md:text-2xl font-display font-bold text-foreground">
                  {education.degree}
                </h3>
                <div className="px-4 py-1 rounded-full bg-primary text-background font-bold text-sm">
                  CGPA: {education.cgpa}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-secondary font-mono text-sm">{education.college}</p>
                <p className="text-foreground/40 text-[10px] font-mono tracking-wider uppercase">{education.period}</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

