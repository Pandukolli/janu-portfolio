"use client";

import { personalInfo } from "@/data";
import Section from "./Section";
import Reveal from "./Reveal";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Terminal, Code2 } from "lucide-react";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16">

        {/* Creative Description */}
        <div className="lg:col-span-3 space-y-6">
          <Reveal>
            <div className="relative p-6 rounded-2xl bg-muted/30 border border-border overflow-hidden">
              <p className="text-lg font-display leading-relaxed text-foreground/90 italic">
                "{personalInfo.about}"
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Reveal>
              <div className="flex gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary transition-colors duration-500 shrink-0">
                  <Terminal size={20} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base mb-0.5">Architecture-First</h4>
                  <p className="text-[11px] text-foreground/50 leading-normal">Designing scalable REST APIs and backend systems.</p>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="flex gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary transition-colors duration-500 shrink-0">
                  <Code2 size={20} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base mb-0.5">QA Engineering</h4>
                  <p className="text-[11px] text-foreground/50 leading-normal">Ensuring 100% production readiness via automation.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Strengths */}
        <div className="lg:col-span-2 space-y-4">
          <Reveal>
            <h3 className="text-base font-display font-bold text-primary mb-4 flex items-center gap-2">
              <Award size={18} /> Strengths
            </h3>
            <div className="space-y-3">
              {personalInfo.strengths.map((strength, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 p-3 rounded-lg bg-background border border-border group hover:border-primary/30 transition-colors"
                >
                  <CheckCircle2 className="text-primary shrink-0" size={14} />
                  <span className="text-[11px] font-mono text-foreground/70">{strength}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>

  );
}
