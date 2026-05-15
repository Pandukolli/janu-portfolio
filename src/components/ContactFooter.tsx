"use client";

import { personalInfo } from "@/data";
import Section from "./Section";
import Reveal from "./Reveal";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { LinkedInIcon } from "./Icons";

const contacts = [
  {
    name: "Email",
    value: personalInfo.email,
    icon: Mail,
    href: `mailto:${personalInfo.email}`,
  },
  {
    name: "Phone",
    value: personalInfo.phone,
    icon: Phone,
    href: `tel:${personalInfo.phone}`,
  },
  {
    name: "LinkedIn",
    value: "Jhansi Rani Gudivada",
    icon: LinkedInIcon,
    href: `https://${personalInfo.linkedin}`,
  },
  {
    name: "Location",
    value: personalInfo.location,
    icon: MapPin,
    href: "#",
  },
];

export function Contact() {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="flex flex-wrap gap-4 justify-center">
        {contacts.map((contact, index) => {
          const Icon = contact.icon;
          return (
            <Reveal key={index}>
              <a
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 p-4 pr-6 rounded-full bg-muted border border-border card-hover group"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-foreground/50 uppercase tracking-widest leading-none mb-1">
                    {contact.name}
                  </div>
                  <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                    {contact.value}
                    <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="py-8 border-t border-border mt-8">

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-foreground/40 text-sm font-mono">
          &copy; {new Date().getFullYear()} Jhansi Rani Gudivada. Built with Next.js & Tailwind.
        </p>
        <div className="flex gap-6 text-foreground/40 text-sm font-mono">
          <a href="#" className="hover:text-primary transition-colors">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
