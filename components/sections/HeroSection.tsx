"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { RiArrowDownLine, RiArrowRightLine } from "react-icons/ri";
import ParticleBackground from "@/components/ui/ParticleBackground";

export default function HeroSection() {
  const t = useTranslations("hero");
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax on mouse move
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 30;
      const y = (e.clientY / innerHeight - 0.5) * 20;

      const orbPurple = container.querySelector(".hero-orb-purple") as HTMLElement;
      const orbRed = container.querySelector(".hero-orb-red") as HTMLElement;
      const profileImg = container.querySelector(".profile-float") as HTMLElement;

      if (orbPurple) orbPurple.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
      if (orbRed) orbRed.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
      if (profileImg) profileImg.style.transform = `translateY(-20px) translate(${x * 0.1}px, ${y * 0.1}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  // Letter-by-letter animation for the title
  const titleWords = [t("title"), t("titleAnd"), t("titleSecond")];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Particles */}
      <div className="absolute inset-0 z-0">
        <ParticleBackground />
      </div>

      {/* Gradient Orbs */}
      <div
        className="hero-orb-purple orb w-[600px] h-[600px] absolute -top-40 -left-40 transition-transform duration-700 ease-out"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)" }}
      />
      <div
        className="hero-orb-red orb w-[400px] h-[400px] absolute top-1/2 -right-20 transition-transform duration-700 ease-out"
        style={{ background: "radial-gradient(circle, rgba(220,38,38,0.1) 0%, transparent 70%)" }}
      />

      {/* Horizontal line decoration */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent pointer-events-none"
        style={{ transformOrigin: "left" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Greeting Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <span className="w-12 h-px bg-purple-500" />
              <span className="text-purple-400 font-mono text-sm tracking-[0.3em] uppercase">
                {t("greeting")}
              </span>
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-6xl md:text-7xl xl:text-8xl leading-none text-white"
              >
                {t("name").split(" ").map((word, i) => (
                  <span key={i} className="block">
                    {i === 1 && (
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600 glow-text-purple">
                        {word}
                      </span>
                    )}
                    {i !== 1 && word}
                  </span>
                ))}
              </motion.h1>
            </div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-0"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-heading text-xl md:text-2xl text-white/80 font-light">
                  {t("title")}
                </span>
                <span className="text-red-500 font-heading text-xl font-bold">{t("titleAnd")}</span>
                <span className="font-heading text-xl md:text-2xl text-white/80 font-light">
                  {t("titleSecond")}
                </span>
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="text-white/50 font-body text-lg leading-relaxed max-w-md"
            >
              {t("subtitle")}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={scrollToProjects}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-full font-heading text-sm tracking-wider overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                  boxShadow: "0 0 30px rgba(168,85,247,0.3)",
                }}
              >
                <span className="relative z-10 text-white">{t("cta1")}</span>
                <RiArrowRightLine className="relative z-10 text-white group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>

              <button
                onClick={scrollToContact}
                className="group flex items-center gap-3 px-8 py-4 rounded-full font-heading text-sm tracking-wider border border-white/20 text-white hover:border-purple-400 hover:bg-white/5 transition-all duration-300"
              >
                {t("cta2")}
                <RiArrowRightLine className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="flex gap-8 pt-4"
            >
              {[
                { value: "20+", label: "Projects" },
                { value: "10+", label: "Skills" },
                { value: "5+", label: "Tools" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-3xl text-purple-400">{stat.value}</p>
                  <p className="font-mono text-xs text-white/30 tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 m-auto w-[400px] h-[400px] rounded-full"
              style={{
                border: "1px dashed rgba(168,85,247,0.2)",
                maxWidth: "100%",
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 m-auto w-[340px] h-[340px] rounded-full"
              style={{
                border: "1px solid rgba(220,38,38,0.1)",
                maxWidth: "100%",
              }}
            />

            {/* Profile image container */}
            <div
              className="profile-float relative w-72 h-72 md:w-80 md:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-glow transition-transform duration-700 ease-out"
              style={{
                animation: "float 6s ease-in-out infinite",
                boxShadow: "0 0 60px rgba(168,85,247,0.2), 0 0 120px rgba(168,85,247,0.05)",
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  border: "2px solid rgba(168,85,247,0.3)",
                  zIndex: 2,
                }}
              />
              <Image
                src="/images/zakaria-profile.jpg"
                alt="Zakaria Boubkeraoui"
                fill
                className="object-cover object-center"
                priority
                onError={(e: any) => {
                  // Fallback: show initials
                  const parent = e.target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a0a2e,#0f0a1a);font-family:Bebas Neue,sans-serif;font-size:5rem;color:#a855f7;">ZB</div>`;
                  }
                }}
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, transparent 50%, rgba(168,85,247,0.1) 100%)",
                  zIndex: 1,
                }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="absolute bottom-4 -left-4 glass-card rounded-2xl px-4 py-3 flex items-center gap-3"
              style={{ animation: "float 5s ease-in-out infinite", animationDelay: "1s" }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <div>
                <p className="font-mono text-xs text-white/60">Status</p>
                <p className="font-heading text-xs text-white font-semibold">Available for work</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-purple-400 transition-colors"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase">{t("scrollDown")}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <RiArrowDownLine className="text-xl" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
