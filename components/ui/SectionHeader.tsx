"use client";

import Reveal from "@/components/animations/Reveal";

interface SectionHeaderProps {
  label: string;
  title: string;
  className?: string;
  centered?: boolean;
}

export default function SectionHeader({
  label,
  title,
  className = "",
  centered = false,
}: SectionHeaderProps) {
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <Reveal delay={0.1}>
        <span className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-purple-400 mb-4">
          <span className="w-8 h-px bg-purple-500 inline-block" />
          {label}
          <span className="w-8 h-px bg-purple-500 inline-block" />
        </span>
      </Reveal>
      <Reveal delay={0.2}>
        <h2 className="font-display text-5xl md:text-7xl text-white glow-text-purple leading-none">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
