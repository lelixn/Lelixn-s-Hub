"use client";

import { PROFILE_CONFIG } from "@/config/profile";
import { PROJECTS } from "@/content/projects";
import { RESUME_DATA } from "@/config/resumeData";

const primaryStack = RESUME_DATA.skills
  .slice(0, 2)
  .flatMap((category) => category.items)
  .slice(0, 5);

export function FloatingPanels() {
  const activeProject = PROJECTS[0];

  return (
    <div className="engineering-panels" aria-hidden="true">
      <div className="engineering-panel engineering-panel--status" data-panel-depth="1">
        <PanelHeader label="developer.status" index="01" />
        <div className="engineering-panel__value">
          <span className="engineering-status-dot" />
          {PROFILE_CONFIG.status}
        </div>
        <div className="engineering-panel__meta">{PROFILE_CONFIG.location}</div>
      </div>

      <div className="engineering-panel engineering-panel--stack" data-panel-depth="2">
        <PanelHeader label="stack.loaded" index="02" />
        <div className="engineering-stack">
          {primaryStack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="engineering-panel__meta">Type-safe systems / web / mobile</div>
      </div>

      <div className="engineering-panel engineering-panel--project" data-panel-depth="3">
        <PanelHeader label="featured.system" index="03" />
        <div className="engineering-panel__project-name">{activeProject.title}</div>
        <div className="engineering-panel__meta">{activeProject.status}</div>
        <div className="engineering-panel__rule">
          <span />
        </div>
        <div className="engineering-panel__meta">{activeProject.elevatorPitch}</div>
      </div>
    </div>
  );
}

function PanelHeader({ label, index }: { label: string; index: string }) {
  return (
    <div className="engineering-panel__header">
      <span>{label}</span>
      <span>{index} / 03</span>
    </div>
  );
}
