import React from "react";
import { PROJECTS } from "@/content/projects";
import ProjectClientPage from "./ProjectClientPage";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({
    slug: p.slug,
  }));
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ProjectClientPage slug={params.slug} />;
}
