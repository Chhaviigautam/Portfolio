"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLinkIcon } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { Button } from "./ui/button";
import { apiFetch } from "@/lib/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [profile, setProfile] = useState(null);
  useEffect(() => { apiFetch("/api/projects").then(setProjects).catch(() => {}); apiFetch("/api/profile").then(setProfile).catch(() => {}); }, []);
  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const shownProjects = featured.length ? featured : projects.slice(0, 3);

  return <div className="space-y-8 md:max-w-3xl md:mx-auto max-w-xl">
    <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:via-white/5 border border-black/20 dark:border-white/20 rounded-2xl p-8 backdrop-blur-sm"><h1 className="text-4xl font-bold bg-gradient-to-r from-black to-black/60 dark:from-white dark:to-white/60 bg-clip-text text-transparent mb-3">Projects</h1><p className="text-black/60 dark:text-white/60 text-base max-w-2xl">A collection of projects built with modern web technologies.</p></div>
    {!projects.length ? <p className="text-black/60 dark:text-white/60">Loading projects...</p> : <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{shownProjects.map((project) => <ProjectCard key={project._id} {...project} />)}</div>}
    <div className="text-center"><Link href="/projects"><Button className="text-sm text-black dark:text-white border border-black/20 dark:border-white/20 bg-transparent">View all projects</Button></Link></div>
    <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:via-white/5 border border-black/20 dark:border-white/20 rounded-2xl p-8 text-center"><h3 className="text-2xl font-bold text-black dark:text-white mb-2">Want to see more?</h3><p className="text-black/60 dark:text-white/60 mb-6">Check out my GitHub for additional projects and contributions.</p>{profile?.socials?.github && <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium">Visit GitHub <ExternalLinkIcon className="size-4" /></a>}</div>
  </div>;
}
