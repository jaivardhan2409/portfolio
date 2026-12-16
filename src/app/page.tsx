"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Home,
  User,
  FolderGit2,
  Award,
  Mail,
  FileText,
  Sun,
  Moon,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { FloatingDock, type DockItem } from "@/components/ui/floating-dock";
import { useTheme } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const AboutSection = dynamic(() => import("@/components/AboutSection"));
const ProjectsSection = dynamic(() => import("@/components/ProjectsSection"));
const JourneySection = dynamic(() => import("@/components/JourneySection"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));
const CuteBot3D = dynamic(() => import("@/components/CuteBot3D"), {
  ssr: false,
});

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("home");
  const [showBot, setShowBot] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const dockItems: DockItem[] = [
    { title: "Home", icon: <Home className="h-4 w-4" />, href: "#home" },
    { title: "About", icon: <User className="h-4 w-4" />, href: "#about" },
    {
      title: "Projects",
      icon: <FolderGit2 className="h-4 w-4" />,
      href: "#projects",
    },
    {
      title: "Certifications",
      icon: <Award className="h-4 w-4" />,
      href: "#certifications",
    },
    { title: "Contact", icon: <Mail className="h-4 w-4" />, href: "#contact" },
    {
      title: "Resume",
      icon: <FileText className="h-4 w-4" />,
      href: PROFILE.resumeUrl,
      external: true,
    },
    {
      title: theme === "dark" ? "Light Mode" : "Dark Mode",
      icon:
        theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        ),
      onClick: toggleTheme,
    },
  ];

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "certifications", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setShowBot(true), {
        timeout: 1500,
      });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setShowBot(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="editorial-grid relative min-h-screen bg-[var(--bg-dominant)] text-[var(--text-primary)]">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <JourneySection />
      <ContactSection />

      {/* Persistent 3D Mascot Companion (desktop & reduced-motion-safe, idle-loaded) */}
      {showBot && <CuteBot3D activeSection={activeSection} />}

      {/* Aceternity Floating Dock */}
      <FloatingDock items={dockItems} />
    </main>
  );
}
