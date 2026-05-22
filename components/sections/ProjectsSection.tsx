"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { RiCloseLine, RiExternalLinkLine } from "react-icons/ri";
import projectsData from "@/data/projects.json";
import SectionHeader from "@/components/ui/SectionHeader";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import Reveal from "@/components/animations/Reveal";

type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  media: string;
  tools: string[];
  year: string;
};

const categories = ["All", "Video Editing", "Design", "Presentations", "Personal Branding"];

export default function ProjectsSection() {
  const t = useTranslations("projects");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  const filterKeys: Record<string, string> = {
    All: "all",
    "Video Editing": "videoEditing",
    Design: "design",
    Presentations: "presentations",
    "Personal Branding": "branding",
  };

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] orb pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.04) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader label={t("label")} title={t("title")} centered className="mb-16" />

        {/* Filter Tabs */}
        <Reveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2.5 rounded-full font-mono text-xs tracking-wider border transition-all duration-300 ${
                  activeFilter === cat
                    ? "bg-purple-600 border-purple-500 text-white shadow-purple-glow"
                    : "border-white/10 text-white/50 hover:border-purple-500/50 hover:text-white"
                }`}
              >
                {t(filterKeys[cat] as any)}
              </motion.button>
            ))}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard
                  project={project as Project}
                  onOpen={() => setSelectedProject(project as Project)}
                  viewLabel={t("viewProject")}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/30 font-mono text-sm">No projects found.</div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            t={t}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
  viewLabel,
}: {
  project: Project;
  onOpen: () => void;
  viewLabel: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      onClick={onOpen}
      className="group glass-card rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-purple-500/30 transition-all duration-500"
      data-cursor-hover
    >
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e: any) => {
            const parent = e.target.parentElement;
            if (parent) {
              // Generate a unique gradient based on category
              const gradients: Record<string, string> = {
                "Video Editing": "linear-gradient(135deg, #1a0533, #3b0764)",
                Design: "linear-gradient(135deg, #0a0a1a, #1a0a2e)",
                Presentations: "linear-gradient(135deg, #1a0a0a, #2e0a0a)",
                "Personal Branding": "linear-gradient(135deg, #0a1a0a, #0a2e1a)",
              };
              parent.style.background =
                gradients[project.category] || "linear-gradient(135deg, #0a0a12, #1a0a2e)";
              parent.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue',sans-serif;font-size:3rem;color:rgba(168,85,247,0.5);">${project.title.charAt(0)}</div>`;
            }
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-80" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="font-heading text-sm text-white tracking-wider flex items-center gap-2">
            {viewLabel} <RiExternalLinkLine />
          </span>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="font-mono text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="font-heading font-semibold text-white text-lg leading-tight group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>
        <p className="font-body text-white/40 text-sm leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Tools + Year */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-wrap gap-1">
            {project.tools.slice(0, 2).map((tool) => (
              <span
                key={tool}
                className="font-mono text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded"
              >
                {tool}
              </span>
            ))}
            {project.tools.length > 2 && (
              <span className="font-mono text-xs text-white/30">+{project.tools.length - 2}</span>
            )}
          </div>
          <span className="font-mono text-xs text-white/20">{project.year}</span>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
  t,
}: {
  project: Project;
  onClose: () => void;
  t: any;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
      style={{ background: "rgba(5,5,8,0.95)", backdropFilter: "blur(20px)" }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 40 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card rounded-2xl overflow-hidden max-w-3xl w-full max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative aspect-video bg-surface-2">
          <Image
            src={project.media}
            alt={project.title}
            fill
            className="object-cover"
            onError={(e: any) => {
              const parent = e.target.parentElement;
              if (parent) {
                parent.style.background = "linear-gradient(135deg, #0a0a1a, #1a0a2e)";
                parent.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:'Bebas Neue',sans-serif;font-size:6rem;color:rgba(168,85,247,0.4);">${project.title.charAt(0)}</div>`;
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/60 hover:text-white hover:border-purple-400 transition-all"
          >
            <RiCloseLine className="text-xl" />
          </button>

          {/* Category */}
          <div className="absolute bottom-4 left-4">
            <span className="font-mono text-xs text-purple-300 bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-full">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-4xl text-white glow-text-purple leading-none">
              {project.title}
            </h2>
            <span className="font-mono text-sm text-white/30 shrink-0">{project.year}</span>
          </div>

          <p className="font-body text-white/60 leading-relaxed">{project.description}</p>

          <div className="space-y-2">
            <p className="font-heading text-sm text-white/50 uppercase tracking-wider">{t("tools")}</p>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="font-mono text-xs border border-purple-500/30 text-purple-300 px-3 py-1.5 rounded-lg"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
