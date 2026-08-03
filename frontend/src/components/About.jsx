"use client";

import { ArrowRight, Briefcase, Code2, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function About() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    apiFetch("/api/profile").then(setProfile).catch(() => {});
  }, []);

  const name = profile?.name || "Portfolio";
  const firstName = name.split(" ")[0];
  const socialUrl = profile?.socials?.linkedin || `mailto:${profile?.socials?.email || ""}`;
  const highlights = [
    { icon: GraduationCap, title: profile?.education?.[0]?.degree || "Education", description: profile?.education?.[0]?.institute || "" },
    { icon: Code2, title: "Problem Solver", description: `${profile?.stats?.problemsSolved || ""} problems solved` },
    { icon: Briefcase, title: "Hackathon Wins", description: `${profile?.stats?.hackathonWins ?? ""} achievements` },
  ];

  return <div className="space-y-8 max-w-3xl">
    <div className="relative bg-gradient-to-br from-transparent via-black/5 to-transparent dark:via-white/5 border border-black/20 dark:border-white/20 rounded-2xl p-8 backdrop-blur-sm overflow-hidden">
      <div className="relative flex flex-col md:flex-row gap-6 items-start md:items-center">
        <img src="/chhavi-gautam.png" alt={name} className="md:size-32 size-20 rounded-full border-2 border-black/20 dark:border-white/20 object-cover shadow-lg" />
        <div className="flex-1 space-y-3"><div><h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-black to-black/60 dark:from-white dark:to-white/60 bg-clip-text text-transparent mb-2">{name}</h1><p className="text-[15px] md:text-lg text-black/60 dark:text-white/60 font-medium">{profile?.tagline || "Loading profile..."}</p></div><div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700/50 rounded-full"><span className="size-2 rounded-full bg-green-500" /><span className="text-sm font-medium text-green-700 dark:text-green-400">Available for work</span></div></div>
      </div>
    </div>
    <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:via-white/5 border border-black/20 dark:border-white/20 rounded-2xl p-8 backdrop-blur-sm"><h2 className="text-3xl font-bold text-black dark:text-white mb-6">About Me</h2><div className="space-y-4"><p className="text-base md:text-lg text-black/70 dark:text-white/70 leading-relaxed">Hi, I&apos;m <span className="font-semibold text-black dark:text-white">{firstName}</span> 👋</p>{(profile?.bio || ["Loading profile details..."]).map((paragraph) => <p key={paragraph} className="text-base md:text-lg text-black/70 dark:text-white/70 leading-relaxed">{paragraph}</p>)}<div className="pt-4"><Link href={socialUrl} target="_blank" className="group inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium transition-all hover:gap-4"><span>Let&apos;s talk</span><ArrowRight className="size-4" /></Link></div></div></div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{highlights.map((highlight) => { const Icon = highlight.icon; return <div key={highlight.title} className="bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 border border-black/20 dark:border-white/20 rounded-xl p-6"><div className="flex items-start gap-4"><div className="p-3 rounded-lg bg-black/5 dark:bg-white/5"><Icon className="size-5" /></div><div><h3 className="font-semibold text-black dark:text-white mb-1">{highlight.title}</h3><p className="text-sm text-black/60 dark:text-white/60">{highlight.description}</p></div></div></div>; })}</div>
  </div>;
}
