"use client";

import { useEffect, useState } from "react";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { apiFetch } from "@/lib/api";

function TimelineItem({ icon: Icon, title, date, points }) {
  return <div className="relative pl-16"><div className="absolute left-0 top-1 size-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center"><Icon className="size-5" /></div><div className="space-y-2"><div className="flex items-baseline gap-4 flex-wrap"><h2 className="text-2xl font-bold">{title}</h2><span className="text-sm text-black/50 dark:text-white/50">{date}</span></div><ul className="list-disc pl-5 space-y-2 text-black/70 dark:text-white/70">{points.map((point) => <li key={point}>{point}</li>)}</ul></div></div>;
}

export default function AboutPage() {
  const [profile, setProfile] = useState(null);
  const [experience, setExperience] = useState([]);
  const [achievements, setAchievements] = useState([]);
  useEffect(() => { apiFetch("/api/profile").then(setProfile).catch(() => {}); apiFetch("/api/experience").then(setExperience).catch(() => {}); apiFetch("/api/achievements").then(setAchievements).catch(() => {}); }, []);
  const education = profile?.education || [];
  return <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white"><div className="max-w-4xl mx-auto px-6 pt-32 pb-16"><h1 className="text-5xl font-bold">About {profile?.name || "Me"}</h1><p className="mt-5 text-xl text-black/60 dark:text-white/60 max-w-2xl">{profile?.tagline || "Loading profile..."}</p>{profile?.location && <p className="mt-2 text-black/50 dark:text-white/50">{profile.location}</p>}</div><div className="max-w-4xl mx-auto px-6 pb-32 space-y-14">{education.map((item) => <TimelineItem key={item.institute} icon={GraduationCap} title={item.degree} date={item.period} points={[item.institute, item.score].filter(Boolean)} />)}{experience.map((item) => <TimelineItem key={item._id} icon={Briefcase} title={`${item.role} · ${item.organization}`} date={item.period} points={item.points || []} />)}{achievements.map((item) => <TimelineItem key={item._id} icon={Award} title={item.title} date={item.date} points={item.points || []} />)}</div></div>;
}
