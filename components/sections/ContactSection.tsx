"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  RiMailLine,
  RiLinkedinBoxFill,
  RiInstagramLine,
  RiSendPlaneLine,
  RiMapPinLine,
} from "react-icons/ri";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/animations/Reveal";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";

const socialLinks = [
  {
    icon: RiLinkedinBoxFill,
    href: "https://www.linkedin.com/in/zakaria-boubkeraoui-2a55a13a9",
    label: "LinkedIn",
    color: "#0077b5",
    glow: "rgba(0,119,181,0.3)",
  },
  {
    icon: RiInstagramLine,
    href: "https://www.instagram.com/_d_zekoo",
    label: "Instagram",
    color: "#e1306c",
    glow: "rgba(225,48,108,0.3)",
  },
  {
    icon: RiMailLine,
    href: "mailto:zaki200615@gmail.com",
    label: "Email",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
  },
];

export default function ContactSection() {
  const t = useTranslations("contact");
  const tForm = useTranslations("contact.form");
  const tInfo = useTranslations("contact.info");

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate sending (replace with real API call)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");

    setTimeout(() => {
      setStatus("idle");
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 font-body text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/8 transition-all duration-300";

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 80%, rgba(220,38,38,0.05) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(168,85,247,0.08) 0%, transparent 50%)",
        }}
      />

      {/* Decorative lines */}
      <div className="absolute left-0 top-1/2 w-32 h-px bg-gradient-to-r from-transparent to-purple-500/30 pointer-events-none" />
      <div className="absolute right-0 top-1/3 w-32 h-px bg-gradient-to-l from-transparent to-red-500/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader label={t("label")} title={t("title")} centered className="mb-6" />

        <Reveal delay={0.3} className="text-center mb-16">
          <p className="font-body text-white/40 text-lg max-w-lg mx-auto">{t("subtitle")}</p>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left Info Panel */}
          <Reveal direction="left" delay={0.3} className="lg:col-span-2 space-y-8">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {/* Email */}
              <a
                href="mailto:zaki200615@gmail.com"
                className="group glass-card rounded-2xl p-6 flex items-center gap-5 border border-white/5 hover:border-purple-500/30 transition-all duration-300 block"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)" }}
                >
                  <RiMailLine className="text-xl text-white" />
                </div>
                <div>
                  <p className="font-mono text-xs text-white/30 tracking-wider mb-1">
                    {tInfo("email")}
                  </p>
                  <p className="font-heading text-white group-hover:text-purple-300 transition-colors">
                    zaki200615@gmail.com
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="glass-card rounded-2xl p-6 flex items-center gap-5 border border-white/5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg, #dc2626, #ef4444)" }}
                >
                  <RiMapPinLine className="text-xl text-white" />
                </div>
                <div>
                  <p className="font-mono text-xs text-white/30 tracking-wider mb-1">
                    {tInfo("location")}
                  </p>
                  <p className="font-heading text-white">{tInfo("locationValue")}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <p className="font-mono text-xs text-white/30 tracking-wider uppercase">{tInfo("social")}</p>
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-xl glass-card border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300"
                    style={{
                      "--hover-glow": link.glow,
                    } as any}
                    aria-label={link.label}
                    data-cursor-hover
                  >
                    <link.icon className="text-lg" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Decorative element */}
            <div className="relative h-32 overflow-hidden rounded-2xl glass-card border border-white/5 p-6 flex items-center justify-center">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(168,85,247,0.1) 0%, transparent 70%)",
                }}
              />
              <p className="font-display text-3xl text-white/20 relative z-10 text-center">
                Let's Create
                <br />
                <span className="text-purple-400/60">Something</span>
                <br />
                Amazing.
              </p>
            </div>
          </Reveal>

          {/* Right — Form */}
          <Reveal direction="right" delay={0.4} className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-8 md:p-10 border border-white/5 space-y-6">
              {/* Form Grid */}
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="font-mono text-xs text-white/30 tracking-wider uppercase">
                    {tForm("name")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder={tForm("name")}
                    className={inputClass}
                    disabled={status === "sending"}
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-xs text-white/30 tracking-wider uppercase">
                    {tForm("email")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder={tForm("email")}
                    className={inputClass}
                    disabled={status === "sending"}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-white/30 tracking-wider uppercase">
                  {tForm("subject")}
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder={tForm("subject")}
                  className={inputClass}
                  disabled={status === "sending"}
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-white/30 tracking-wider uppercase">
                  {tForm("message")}
                </label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder={tForm("message")}
                  rows={6}
                  className={`${inputClass} resize-none`}
                  disabled={status === "sending"}
                />
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 font-mono text-sm text-center"
                >
                  {tForm("success")}
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-sm text-center"
                >
                  {tForm("error")}
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                onClick={handleSubmit}
                disabled={status === "sending" || status === "success"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-3 py-5 rounded-xl font-heading text-white tracking-wider transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                  boxShadow: "0 0 40px rgba(168,85,247,0.2)",
                }}
                data-cursor-hover
              >
                <span className="relative z-10">
                  {status === "sending" ? tForm("sending") : tForm("send")}
                </span>
                <RiSendPlaneLine className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
