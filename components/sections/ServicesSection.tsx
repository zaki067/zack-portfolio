"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  RiVideoLine,
  RiPencilRulerLine,
  RiInstagramLine,
  RiAwardLine,
  RiPresentationLine,
  RiArrowRightLine,
} from "react-icons/ri";
import SectionHeader from "@/components/ui/SectionHeader";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import Reveal from "@/components/animations/Reveal";

const serviceIcons = [
  RiVideoLine,
  RiPencilRulerLine,
  RiInstagramLine,
  RiAwardLine,
  RiPresentationLine,
];

const serviceColors = [
  { from: "#7c3aed", to: "#a855f7", glow: "rgba(168,85,247,0.3)" },
  { from: "#dc2626", to: "#ef4444", glow: "rgba(220,38,38,0.3)" },
  { from: "#7c3aed", to: "#c084fc", glow: "rgba(192,132,252,0.3)" },
  { from: "#dc2626", to: "#f87171", glow: "rgba(248,113,113,0.3)" },
  { from: "#6d28d9", to: "#a855f7", glow: "rgba(109,40,217,0.3)" },
];

const serviceKeys = ["videoEditing", "contentCreation", "socialMedia", "branding", "presentations"];

export default function ServicesSection() {
  const t = useTranslations("services");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(168,85,247,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader label={t("label")} title={t("title")} className="mb-20" />

        <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1} delay={0.3}>
          {serviceKeys.map((key, i) => {
            const Icon = serviceIcons[i];
            const color = serviceColors[i];
            const isHovered = hoveredIndex === i;

            return (
              <StaggerItem key={key}>
                <motion.div
                  onHoverStart={() => setHoveredIndex(i)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card rounded-2xl p-8 border border-white/5 hover:border-purple-500/30 transition-all duration-500 group cursor-default relative overflow-hidden"
                  data-cursor-hover
                >
                  {/* Background gradient on hover */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 30% 50%, ${color.glow} 0%, transparent 70%)`,
                    }}
                  />

                  {/* Number */}
                  <span className="absolute top-6 right-6 font-display text-6xl text-white/5 select-none">
                    0{i + 1}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 relative z-10"
                    style={{
                      background: isHovered
                        ? `linear-gradient(135deg, ${color.from}, ${color.to})`
                        : "rgba(255,255,255,0.05)",
                      boxShadow: isHovered ? `0 0 30px ${color.glow}` : "none",
                    }}
                  >
                    <Icon
                      className="text-2xl transition-colors duration-500"
                      style={{ color: isHovered ? "white" : color.from }}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className="font-heading text-xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300 relative z-10"
                    style={
                      isHovered
                        ? {
                            backgroundImage: `linear-gradient(135deg, ${color.from}, ${color.to})`,
                            WebkitBackgroundClip: "text",
                          }
                        : {}
                    }
                  >
                    {t(`items.${key}.title` as any)}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-white/50 text-sm leading-relaxed relative z-10">
                    {t(`items.${key}.description` as any)}
                  </p>

                  {/* Separator */}
                  <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between relative z-10">
                    <span className="font-mono text-xs text-white/20 tracking-wider">
                      Service 0{i + 1}
                    </span>
                    <motion.div
                      whileHover={{ x: 4 }}
                      style={{ color: color.from }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <RiArrowRightLine className="text-lg" />
                    </motion.div>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* CTA */}
        <Reveal delay={0.5} className="text-center mt-16">
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-heading text-sm tracking-wider text-white relative overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              boxShadow: "0 0 40px rgba(168,85,247,0.3)",
            }}
          >
            <span className="relative z-10">{t("cta")}</span>
            <RiArrowRightLine className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </Reveal>
      </div>
    </section>
  );
}
