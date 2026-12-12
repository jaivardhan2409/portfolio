"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Home,
  User,
  FolderGit2,
  Compass,
  Mail,
  FileText,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import JourneySection from "@/components/JourneySection";
import ContactSection from "@/components/ContactSection";
import { FloatingDock, type DockItem } from "@/components/ui/floating-dock";
import { PROFILE } from "@/data/portfolio";

const CuteBot3D = dynamic(() => import("@/components/CuteBot3D"), {
  ssr: false,
});

const DOCK_ITEMS: DockItem[] = [
  { title: "Home", icon: <Home className="h-4 w-4" />, href: "#home" },
  { title: "About", icon: <User className="h-4 w-4" />, href: "#about" },
  {
    title: "Projects",
    icon: <FolderGit2 className="h-4 w-4" />,
    href: "#projects",
  },
  {
    title: "Journey",
    icon: <Compass className="h-4 w-4" />,
    href: "#journey",
  },
  { title: "Contact", icon: <Mail className="h-4 w-4" />, href: "#contact" },
  {
    title: "Resume",
    icon: <FileText className="h-4 w-4" />,
    href: PROFILE.resumeUrl,
    external: true,
  },
];

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "journey", "contact"];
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

  return (
    <main className="editorial-grid relative min-h-screen bg-[#090D12] text-slate-100">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <JourneySection />
      <ContactSection />

      {/* Persistent 3D Cute Mini-Bot Companion */}
      <CuteBot3D activeSection={activeSection} />

      {/* Aceternity Floating Dock */}
      <FloatingDock items={DOCK_ITEMS} />
    </main>
  );
}
