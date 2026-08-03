"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Dock, DockIcon } from "@/components/ui/dock";
import { apiFetch } from "@/lib/api";

export function DockDemo() {
  const [socials, setSocials] = useState(null);
  useEffect(() => { apiFetch("/api/profile").then((profile) => setSocials(profile.socials)).catch(() => {}); }, []);
  const links = [{ href: socials?.github, icon: Github, label: "GitHub" }, { href: socials?.linkedin, icon: Linkedin, label: "LinkedIn" }, { href: socials?.email && `mailto:${socials.email}`, icon: Mail, label: "Email" }, { href: socials?.phone && `tel:${socials.phone}`, icon: Phone, label: "Phone" }].filter((item) => item.href);
  if (!links.length) return null;
  return <div className="relative"><Dock iconMagnification={60} iconDistance={100}>{links.map(({ href, icon: Icon, label }) => <DockIcon key={label} className="bg-black/10 dark:bg-white/10"><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}><Icon className="size-full p-3" /></a></DockIcon>)}</Dock></div>;
}
