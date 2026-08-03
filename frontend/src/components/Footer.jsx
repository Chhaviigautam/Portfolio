"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function Footer() {
  const [profile, setProfile] = useState(null);
  useEffect(() => { apiFetch("/api/profile").then(setProfile).catch(() => {}); }, []);
  return <footer className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-black"><div className="max-w-4xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm"><span className="font-medium text-black dark:text-white">{profile?.name || "Portfolio"}</span><span className="text-black/40 dark:text-white/40">© {new Date().getFullYear()} All rights reserved</span></div></footer>;
}
