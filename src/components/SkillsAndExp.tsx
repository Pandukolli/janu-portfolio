"use client";

import { skills, experience } from "@/data";
import Section from "./Section";
import Reveal from "./Reveal";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

const CircularProgress = null; // Removed unused component


export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skills.map((group, i) => (
          <Reveal key={i}>
            <div className="p-6 rounded-2xl bg-muted/30 border border-border h-full">
              <h3 className="text-lg font-display font-bold text-secondary mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-background border border-border text-xs font-mono text-foreground/70 hover:border-primary/50 transition-colors"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="max-w-4xl mx-auto space-y-6">
        {experience.map((exp, index) => (
          <Reveal key={index}>
            <div className="p-6 md:p-8 rounded-2xl bg-muted/40 border border-border hover:border-primary/20 transition-colors">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-1">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-[10px] font-mono text-foreground/50 uppercase tracking-wider">
                    <span className="flex items-center gap-1 text-primary"><Briefcase size={12} /> {exp.company}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {exp.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {exp.period}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {exp.points.map((point, idx) => (
                  <div key={idx} className="flex gap-2 text-foreground/70 leading-relaxed text-xs">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

