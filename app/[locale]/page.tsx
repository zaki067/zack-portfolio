"use client";

import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ParticleBackground from "@/components/ui/ParticleBackground";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ContactSection from "@/components/sections/ContactSection";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";

export default function HomePage() {
  return (
    <SmoothScroll>
      <ScrollProgressBar />
      <CustomCursor />
      <div className="relative min-h-screen bg-[#050508] noise">
        {/* Global Grid Background */}
        <div className="fixed inset-0 grid-bg opacity-100 pointer-events-none z-0" />

        <Navbar />

        <main>
          <section id="home">
            <HeroSection />
          </section>
          <section id="about">
            <AboutSection />
          </section>
          <section id="projects">
            <ProjectsSection />
          </section>
          <section id="services">
            <ServicesSection />
          </section>
          <section id="contact">
            <ContactSection />
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
