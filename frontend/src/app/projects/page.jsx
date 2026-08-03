"use client";

import { useEffect, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { apiFetch } from "@/lib/api";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { apiFetch("/api/projects").then(setProjects).catch((err) => setError(err.message)); }, []);
  return <div className="min-h-screen max-w-3xl mx-auto px-4 pt-32 pb-12"><h1 className="text-5xl font-serif text-black dark:text-white mb-10">Projects</h1>{error && <p className="text-red-600">{error}</p>}{!error && !projects.length && <p className="text-black/60 dark:text-white/60">Loading projects...</p>}<div className="grid grid-cols-1 md:grid-cols-2 gap-6">{projects.map((project) => <ProjectCard key={project._id} {...project} />)}</div></div>;
}
