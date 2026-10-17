"use client";
import { ProjectPreview } from "@webprodigies/flute/preview";
import React from "react";
import { sceneModules } from "./catalog";
// Host-owned development flag: no process, Vite or Electron globals in this adapter.

export function FluteProjectPreview({ children, enabled, active, ...props }) {
  if (!enabled) return children;
  return (
    <ProjectPreview
      {...props}
      projectId="d53d9d08-594d-47d1-91ff-ab3c051b052e"
      enabled={enabled}
      active={active}
      sceneModules={sceneModules}
    >
      {children}
    </ProjectPreview>
  );
}
