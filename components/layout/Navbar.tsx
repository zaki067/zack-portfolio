"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { RiMenuLine, RiCloseLine, RiDownloadLine } from "react-icons/ri";

const localeLabels: Record<string, string> = {
  en: "EN",
  fr: "FR",
  ar: "ع",
};

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { key: "home", href: "#home" },
    { key: "about", href: "#about" },
    { key: "projects", href: "#projects" },
    { key: "services", href: "#services" },
    { key: "contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = navLinks.map((l) => l.key);
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const switchLocale = (newLocale: string) => {
    router.push(`/${newLocale}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 glass-card border-b border-purple-500/10"
            : "py-6 bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="relative z-10 flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-purple-500/30 group-hover:border-purple-400 transition-colors">
              <Image
                src="/images/logo.png"
                alt="Logo"
                width={40}
                height={40}
                className="object-cover"
                onError={(e: any) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
            <span className="font-heading font-bold text-white text-sm tracking-wider hidden sm:block">
              ZB<span className="text-purple-400">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => handleNavClick(link.href)}
                className={`relative text-sm font-heading tracking-wide transition-colors duration-300 group ${
                  activeSection === link.key
                    ? "text-purple-400"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {t(link.key)}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-purple-400 transition-all duration-300 ${
                    activeSection === link.key ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 border border-white/10 rounded-full p-1">
              {Object.entries(localeLabels).map(([loc, label]) => (
                <button
                  key={loc}
                  onClick={() => switchLocale(loc)}
                  className={`text-xs font-mono px-3 py-1.5 rounded-full transition-all duration-300 ${
                    locale === loc
                      ? "bg-purple-600 text-white"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* CV Button */}
            <a
              href="/files/zakaria-cv.pdf"
              download
              className="flex items-center gap-2 text-xs font-mono tracking-wider border border-purple-500/50 text-purple-400 px-4 py-2 rounded-full hover:bg-purple-500/10 hover:border-purple-400 transition-all duration-300"
            >
              <RiDownloadLine className="text-sm" />
              {t("downloadCV")}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 z-50 relative"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <RiCloseLine className="text-2xl text-purple-400" />
            ) : (
              <RiMenuLine className="text-2xl" />
            )}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: "rgba(5,5,8,0.98)", backdropFilter: "blur(20px)" }}
          >
            {/* Background orb */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 orb orb-purple opacity-30" />

            <div className="flex flex-col items-center justify-center h-full gap-8 relative z-10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNavClick(link.href)}
                  className="font-display text-5xl text-white/70 hover:text-white hover:glow-text-purple transition-all duration-300"
                >
                  {t(link.key)}
                </motion.button>
              ))}

              {/* Language Switcher Mobile */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-3 mt-4"
              >
                {Object.entries(localeLabels).map(([loc, label]) => (
                  <button
                    key={loc}
                    onClick={() => { switchLocale(loc); setMenuOpen(false); }}
                    className={`text-sm font-mono px-4 py-2 rounded-full border transition-all duration-300 ${
                      locale === loc
                        ? "bg-purple-600 border-purple-500 text-white"
                        : "border-white/20 text-white/50 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </motion.div>

              {/* CV Download Mobile */}
              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                href="/files/zakaria-cv.pdf"
                download
                className="flex items-center gap-2 text-sm font-mono border border-purple-500/50 text-purple-400 px-6 py-3 rounded-full"
              >
                <RiDownloadLine />
                {t("downloadCV")}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
