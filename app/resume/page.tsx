import Link from "next/link";
import { awards, email, github, linkedin, projects, skills } from "../data";
import PrintButton from "./print";
import ThemeToggle from "../theme-toggle";

export const metadata = { title: "Résumé · Anwesha Baidya" };

export default function Resume() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-gray-700 print:p-0 print:text-[10pt] print:leading-snug [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:border-b [&_h2]:border-gray-200 [&_h2]:pb-1 [&_h2]:font-semibold [&_h2]:text-black">
      <nav className="mb-10 flex items-center justify-between text-blue-700 print:hidden">
        <Link href="/">← Portfolio</Link>
        <ThemeToggle />
        <PrintButton />
      </nav>
      <h1 className="text-2xl font-semibold text-gray-900">Anwesha Baidya</h1>
      <p className="my-1">AI/ML Engineering · Kolkata, India</p>
      <div className="flex flex-wrap gap-x-4 text-blue-700">
        <a href={"mailto:" + email}>{email}</a>
        <a href={github}>GitHub / Anwesha2006</a>
        <a href={linkedin}>LinkedIn</a>
      </div>
      <h2>Education</h2>
      <p>Narula Institute of Technology · B.Tech in Computer Science &amp; Engineering · Expected May 2028</p>
      <h2>Projects</h2>
      {projects.map(p => (
        <article key={p.name} className="mb-3 break-inside-avoid">
          <h3><a href={p.href} className="font-semibold text-blue-700">{p.name}</a> · {p.stack}</h3>
          <p>{p.description}</p>
        </article>
      ))}
      <h2>Technical skills</h2>
      {skills.map(([group, tools]) => <p key={group}><strong>{group}</strong> · {tools}</p>)}
      <h2>Achievements</h2>
      {awards.map(a => <p key={a.event}><strong>{a.event} {a.year}</strong> · {a.result}</p>)}
    </main>
  );
}
