"use client";

import { useEffect, useState } from "react";
import * as motion from "motion/react-client";
import { useDarkMode } from "@/darkModeContext/DarkMode";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

export default function Navbar() {
  const { dark, toggleDarkMode } = useDarkMode();
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  useEffect(() => { const resize = () => setIsMobile(window.innerWidth <= 768); resize(); window.addEventListener("resize", resize); apiFetch("/api/profile").then(setProfile).catch(() => {}); return () => window.removeEventListener("resize", resize); }, []);
  const navItems = [{ name: "Home", href: "/" }, { name: "About", href: "/about" }, { name: "Projects", href: "/projects" }, { name: "Contact", href: "/contact" }];
  const navigate = (href) => { router.push(href); setIsMenuOpen(false); };
  return <motion.nav initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl rounded-full border backdrop-blur-lg bg-white/70 dark:bg-black/60 border-neutral-300 dark:border-white/30 px-4 py-2"><div className="flex items-center justify-between"><img src="/chhavi-gautam.png" alt={profile?.name || "Profile"} className="size-9 rounded-full object-cover border border-black/20 dark:border-white/20" />{!isMobile && <div className="flex gap-6 text-sm">{navItems.map((item) => <button key={item.name} onClick={() => navigate(item.href)} className="text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white transition">{item.name}</button>)}</div>}<div className="flex items-center gap-3">{dark ? <Sun size={20} onClick={toggleDarkMode} className="cursor-pointer text-white/70" /> : <Moon size={20} onClick={toggleDarkMode} className="cursor-pointer text-black/60" />}{isMobile && <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-1 rounded-md border dark:border-white/30">{isMenuOpen ? <X size={20} /> : <Menu size={20} />}</button>}</div></div>{isMobile && isMenuOpen && <div className="absolute top-14 left-0 w-full rounded-2xl border border-neutral-300 dark:border-white/30 bg-white dark:bg-black p-6 flex flex-col gap-5 text-center">{navItems.map((item) => <button key={item.name} onClick={() => navigate(item.href)} className="text-black/70 dark:text-white/70 text-xl">{item.name}</button>)}</div>}</motion.nav>;
}
