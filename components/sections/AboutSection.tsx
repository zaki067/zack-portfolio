"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import SectionHeader from "@/components/ui/SectionHeader";

const skills = [
  { key: "videoEditing", level: 90 },
  { key: "contentCreation", level: 92 },
  { key: "canvaDesign", level: 88 },
  { key: "photography", level: 75 },
  { key: "socialMedia", level: 82 },
  { key: "branding", level: 78 },
  { key: "capcut", level: 90 },
  { key: "inshot", level: 85 },
  { key: "picsart", level: 80 },
  { key: "meitu", level: 75 },
];

function SkillBar({ nameKey, level, delay }: { nameKey: string; level: number; delay: number }) {
  const t = useTranslations("about.skills");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-heading text-sm text-white/70">{t(nameKey as any)}</span>
        <span className="font-mono text-xs text-purple-400">{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function AboutSection() {
  const t = useTranslations("about");
  const tStats = useTranslations("about.stats");

  const stats = [
    { value: "20+", key: "projects" },
    { value: "10", key: "skills" },
    { value: "5+", key: "tools" },
    { value: "2+", key: "experience" },
  ];

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Orbs */}
      <div
        className="absolute top-1/4 right-0 w-96 h-96 orb"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 orb"
        style={{ background: "radial-gradient(circle, rgba(220,38,38,0.06) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader label={t("label")} title={t("title")} className="mb-20" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Image + Stats */}
          <div className="space-y-8">
            <Reveal direction="left" delay={0.3}>
              <div className="relative">
                {/* Main image */}
                <div
                  className="relative w-full max-w-md mx-auto lg:mx-0 aspect-[4/5] rounded-2xl overflow-hidden border border-purple-500/20"
                  style={{ boxShadow: "0 0 60px rgba(168,85,247,0.1)" }}
                >
                  <Image
                    src="/images/zakaria-profile.jpg"
                    alt="Zakaria"
                    fill
                    className="object-cover object-center"
                    onError={(e: any) => {
                      const parent = e.target.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a0a2e,#0f0a1a);font-family:Bebas Neue,sans-serif;font-size:8rem;color:#a855f7;letter-spacing:0.1em;">ZB</div>`;
                      }
                    }}
                  />
                  {/* Corner decoration */}
                  <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-purple-400/50 rounded-tr-lg" />
                  <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-red-500/50 rounded-bl-lg" />
                  {/* Gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(5,5,8,0.8) 0%, transparent 50%)",
                    }}
                  />
                </div>

                {/* Floating experience badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -right-4 glass-card rounded-2xl p-4 text-center"
                  style={{ boxShadow: "0 0 30px rgba(168,85,247,0.2)" }}
                >
                  <p className="font-display text-4xl text-purple-400">2+</p>
                  <p className="font-mono text-xs text-white/50 mt-1">Years<br />Experience</p>
                </motion.div>
              </div>
            </Reveal>

            {/* Stats Grid */}
            <Stagger className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4" staggerDelay={0.1} delay={0.4}>
              {stats.map((stat) => (
                <StaggerItem key={stat.key}>
                  <div className="glass-card rounded-xl p-4 text-center border border-purple-500/10 hover:border-purple-500/30 transition-colors">
                    <p className="font-display text-3xl text-white glow-text-purple">{stat.value}</p>
                    <p className="font-mono text-xs text-white/40 mt-1 tracking-wider">{tStats(stat.key as any)}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* Right — Bio + Skills */}
          <div className="space-y-10">
            {/* Bio */}
            <Reveal delay={0.4} direction="right">
              <div className="space-y-4">
                <p className="font-body text-white/60 text-lg leading-relaxed">
                  {t("bio")}
                </p>
              </div>
            </Reveal>

            {/* Skills */}
            <Reveal delay={0.5} direction="right">
              <div className="space-y-6">
                <h3 className="font-heading text-xl text-white font-semibold">{t("skillsTitle")}</h3>
                <div className="space-y-5">
                  {skills.map((skill, i) => (
                    <SkillBar
                      key={skill.key}
                      nameKey={skill.key}
                      level={skill.level}
                      delay={0.1 + i * 0.06}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
