"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";
import { ArrowUp, Award, CodeXml, FileText, FolderGit2, Github, Globe, Laptop, Linkedin, Mail, Search, Send, UserRound } from "lucide-react";
import { awards, email, github, linkedin, medium, projects, skills } from "./data";

const menu = [
  { id: "about", label: "About Me", hint: "hi, I’m Anwesha", icon: UserRound, color: "#3b82f6", keywords: "Kolkata AI/ML Engineering" },
  { id: "experience", label: "Experience", hint: "what I’ve worked on", icon: Laptop, color: "#f97316", keywords: "education Narula open source hackathons work" },
  { id: "projects", label: "Projects & Experiments", hint: "AI & web apps", icon: FolderGit2, color: "#a855f7", keywords: projects.map(p => p.name + " " + p.field).join(" ") },
  { id: "skills", label: "Technical Skills", hint: "tools I use", icon: CodeXml, color: "#06a975", keywords: skills.flat().join(" ") },
  { id: "achievements", label: "Achievements", hint: "hackathon highlights", icon: Award, color: "#3b82f6", keywords: awards.map(a => a.event).join(" ") },
  { id: "colophon", label: "Colophon", hint: "how I built this site", icon: Globe, color: "#a855f7", keywords: "credits fonts design" },
];

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", weekday: "long", hour: "2-digit", minute: "2-digit",
});

function KolkataTime() {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const update = () => setNow(new Date());
    const start = setTimeout(update, 0);
    const timer = setInterval(update, 10000);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, []);
  const parts = now && clock.formatToParts(now);
  const get = (type: string) => parts?.find(part => part.type === type)?.value;
  return (
    <div className="mt-2 flex h-[33px] items-center justify-between border-t border-gray-100 px-3 text-xs text-gray-500">
      <span>{now ? "Happy " + get("weekday") + "!" : "Kolkata, India"}</span>
      <span>{now && get("hour") + ":" + get("minute")} GMT+5:30</span>
    </div>
  );
}

export function Directory() {
  const [query, setQuery] = useState("");
  const term = query.toLowerCase().trim();
  const matches = menu.filter(item =>
    [item.label, item.keywords, item.hint].join(" ").toLowerCase().includes(term)
  );

  function open(id: string) {
    const section = document.getElementById(id);
    if (!section) return;
    if (id === "projects" && term) {
      const project = projects.find(p => (p.name + " " + p.field).toLowerCase().includes(term));
      if (project) section.querySelector<HTMLButtonElement>(`[aria-label="${project.name}"]`)?.click();
    }
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: "start" });
  }

  return (
    <nav aria-label="Portfolio sections" className="mx-auto w-full max-w-sm">
      <form role="search" className="relative" onSubmit={event => {
        event.preventDefault();
        if (matches.length) open(matches[0].id);
      }}>
        <input
          value={query}
          onChange={event => setQuery(event.target.value)}
          onKeyDown={event => {
            if (event.key === "Escape") setQuery("");
            if (event.key === "ArrowDown") {
              event.preventDefault();
              document.querySelector<HTMLButtonElement>("#sections button")?.focus();
            }
          }}
          placeholder="What’s up?"
          aria-label="Search portfolio sections"
          aria-controls="sections"
          className="h-9 w-full rounded-lg border border-neutral-200 px-3 pr-10 text-sm placeholder:text-gray-500 focus:outline-2 focus:outline-black"
        />
        <button aria-label="Go to first match" disabled={!matches.length}
          className="absolute inset-y-0 right-0 grid w-10 place-items-center text-gray-400 hover:text-gray-700">
          {term ? <Send size={16} /> : <Search size={16} />}
        </button>
      </form>
      <div className="mt-2 overflow-hidden rounded-md border border-neutral-200 shadow-xs">
        <ul id="sections" onKeyDown={event => {
          const list = Array.from(event.currentTarget.querySelectorAll("button"));
          const index = list.indexOf(event.target as HTMLButtonElement);
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const next = list[index + (event.key === "ArrowDown" ? 1 : -1)];
            (next ?? event.currentTarget.closest("nav")?.querySelector("input"))?.focus();
          }
          if (event.key === "Escape") {
            setQuery("");
            event.currentTarget.closest("nav")?.querySelector("input")?.focus();
          }
        }}>
          {matches.map(({ id, label, hint, icon: Icon, color }) => (
            <li key={id}>
              <button onClick={() => open(id)} className="flex h-9 w-full items-center gap-2 rounded-md px-3 text-left hover:bg-gray-200 focus-visible:bg-gray-100 focus-visible:outline-offset-[-2px]">
                <Icon size={16} color={color} strokeWidth={1.8} className="shrink-0" />
                <span className="shrink-0 text-sm font-medium">{label}</span>
                <span className="ml-auto truncate text-xs text-gray-500">{hint}</span>
              </button>
            </li>
          ))}
        </ul>
        {!matches.length && <div role="status" className="flex justify-between px-3 pt-2 text-sm">No matching sections<button className="text-blue-700" onClick={() => setQuery("")}>Clear search</button></div>}
        <KolkataTime />
      </div>
    </nav>
  );
}

function MediumIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="6.75" cy="12" r="6.75" />
      <ellipse cx="17.75" cy="12" rx="3.25" ry="6.4" />
      <ellipse cx="23" cy="12" rx="1" ry="5.75" />
    </svg>
  );
}

const links = [
  { name: "LinkedIn", href: linkedin, icon: Linkedin, color: "var(--linkedin)" },
  { name: "Résumé", href: "/resume", icon: FileText, color: "var(--resume)" },
  { name: "GitHub", href: github, icon: Github, color: "var(--color-gray-900)" },
  { name: "Email", href: "mailto:" + email, icon: Mail, color: "var(--mail)" },
  { name: "Medium", href: medium, icon: MediumIcon, color: "var(--color-gray-900)" },
];

export function Dock() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <div className="dock-fade" />
      <nav className="dock" aria-label="Contact and profiles">
        {links.map(({ name, href, icon: Icon, color }) => (
          <Link key={name} href={href} aria-label={name} style={{ color }}
            target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
            <Icon size={24} strokeWidth={2.2} />
            <span>{name}</span>
          </Link>
        ))}
        <ThemeToggle />
      </nav>
      {showTop && <a href="#top" className="back" aria-label="Back to top"><ArrowUp size={20} /></a>}
    </>
  );
}
