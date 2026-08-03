"use client";

import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function Contact() {
  const [profile, setProfile] = useState(null);
  useEffect(() => { apiFetch("/api/profile").then(setProfile).catch(() => {}); }, []);
  const socials = profile?.socials || {};
  const contacts = [
    { name: "GitHub", icon: Github, href: socials.github },
    { name: "LinkedIn", icon: Linkedin, href: socials.linkedin },
    { name: "Email", icon: Mail, href: socials.email && `mailto:${socials.email}`, label: socials.email },
    { name: "Phone", icon: Phone, href: socials.phone && `tel:${socials.phone.replace(/\s/g, "")}`, label: socials.phone },
  ].filter((item) => item.href);

  return <div className="min-h-[50vh] w-full bg-gradient-to-br from-transparent via-black/5 to-transparent dark:via-white/5 border border-black/20 dark:border-white/20 mt-5 rounded-2xl p-6 backdrop-blur-sm"><div className="mb-8"><h2 className="text-3xl font-bold dark:text-white mb-2">Let&apos;s Connect</h2><p className="text-sm text-black/60 dark:text-white/60">Reach out by email, phone, or social media.</p></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{contacts.map((contact) => { const Icon = contact.icon; return <a key={contact.name} href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-4 rounded-xl p-5 border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white transition"><span className="p-3 rounded-full bg-black/5 dark:bg-white/5"><Icon className="size-6" /></span><span><strong className="block text-black dark:text-white">{contact.name}</strong><span className="text-sm text-black/60 dark:text-white/60">{contact.label || `Visit ${contact.name}`}</span></span></a>; })}</div></div>;
}
