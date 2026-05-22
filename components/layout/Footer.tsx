"use client";

import { useTranslations, useLocale } from "next-intl";
import { RiLinkedinBoxFill, RiInstagramLine, RiMailLine } from "react-icons/ri";
import { motion } from "framer-motion";

const socialLinks = [
  {
    icon: RiLinkedinBoxFill,
    href: "https://www.linkedin.com/in/zakaria-boubkeraoui-2a55a13a9",
    label: "LinkedIn",
    color: "hover:text-blue-400",
  },
  {
    icon: RiInstagramLine,
    href: "https://www.instagram.com/_d_zekoo",
    label: "Instagram",
    color: "hover:text-pink-400",
  },
  {
    icon: RiMailLine,
    href: "mailto:zaki200615@gmail.com",
    label: "Email",
    color: "hover:text-purple-400",
  },
];

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="relative border-t border-white/5 py-12 px-6 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-px">
        <div className="w-96 h-20 -translate-x-1/2 -translate-y-full orb orb-purple opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Brand */}
        <div className="text-center md:text-left">
          <p className="font-display text-2xl text-white glow-text-purple">ZB.</p>
          <p className="text-xs font-mono text-white/30 mt-1 tracking-wider">
            {t("madeWith")} ♥
          </p>
        </div>

        {/* Social */}
        <div className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.1 }}
              className={`text-white/40 text-xl transition-colors duration-300 ${link.color}`}
              aria-label={link.label}
            >
              <link.icon />
            </motion.a>
          ))}
        </div>

        {/* Rights */}
        <p className="text-xs font-mono text-white/20 tracking-wider">
          © {new Date().getFullYear()} Zakaria Boubkeraoui. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
