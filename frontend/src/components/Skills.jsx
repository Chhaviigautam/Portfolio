"use client";

import { useEffect, useState } from "react";
import TechUsed from "./techUsed";
import { apiFetch } from "@/lib/api";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  useEffect(() => { apiFetch("/api/skills").then(setSkills).catch(() => {}); }, []);

  if (!skills.length) return <p className="mt-3 text-black/60 dark:text-white/60">Loading skills...</p>;
  return <div className="h-auto max-w-3xl">{skills.map((skill) => <div key={skill._id || skill.category}><h2 className="text-2xl mt-7 font-serif text-black dark:text-white">{skill.category}</h2><div className="flex flex-wrap gap-4 mt-1">{skill.items.map((name, index) => <TechUsed tech={name} key={name} id={index} />)}</div></div>)}</div>;
}
