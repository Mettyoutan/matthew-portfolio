"use client";

import { useState } from "react";
import { About } from "@/components/about";
import { ProjectDrawer } from "@/components/project-drawer";
import { Work } from "@/components/work";
import type { Project } from "@/content/site";

export function PortfolioSections() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectSkill = (skill: string) => {
    setActiveSkill((prev) => (prev === skill ? null : skill));
  };

  return (
    <>
      <Work
        activeSkill={activeSkill}
        onClearSkill={() => setActiveSkill(null)}
        onInspectProject={setSelectedProject}
      />
      <About
        activeSkill={activeSkill}
        onSelectSkill={handleSelectSkill}
        onInspectProject={setSelectedProject}
      />
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
