import Image from "next/image";
import Link from "next/link";
import { awards, github, skills } from "./data";
import { Drawing } from "./illustrations";
import { Directory, Dock } from "./navigation";
import Projects from "./projects";

function Panel({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + "-title"} className="panel">
      <div className="flex h-[35px] items-end gap-2 border-b border-neutral-200 bg-[#f7f7f7] px-3 pb-2" aria-hidden="true">
        <i className="size-3 rounded-full bg-[#ef4444]" />
        <i className="size-3 rounded-full bg-[#facc15]" />
        <i className="size-3 rounded-full bg-[#22c55e]" />
      </div>
      <div className="panel-body">
        <h2 id={id + "-title"} className="text-center text-lg font-medium">
          {id === "about" && <span className="sr-only">About Me. </span>}
          {title}
          {(id === "about" || id === "colophon") &&
            <svg viewBox="0 0 100 8" className="squiggle" fill="none" aria-hidden="true">
              <path d="M1 5Q26 4 48 1.8C64 0 52 8 68 7L99 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>}
        </h2>
        {children}
      </div>
    </section>
  );
}

const experience = [
  { name: "Narula Institute of Technology", subtitle: "B.Tech in Computer Science & Engineering", detail: "Kolkata · Expected May 2028", href: "/resume" },
  { name: "Open source", subtitle: "GitHub contributions", detail: "Explore my repositories", href: github + "?tab=repositories" },
  { name: "Hackathons", subtitle: "Cybersecurity and education projects", detail: "See results from 2025 and 2026", href: "#achievements" },
];

function About() {
  return (
    <Panel id="about" title="AI/ML Engineering · Kolkata">
      <div className="space-y-[1.625em] p-3 text-sm leading-relaxed text-gray-700">
        <p>Hi! I’m <a className="intro-name font-semibold text-blue-800" href={github}>Anwesha<span>Find me on GitHub ↗</span></a>, a computer science student at Narula Institute of Technology. I build <strong>conversational agents</strong> and tools that keep sensitive data out of AI prompts.</p>
        <p>Two questions guide my recent projects. What can a daily check-in tell us over time? And what should a language model never see?</p>
      </div>
      <div className="bio">
        <dl>
          <div><dt>Focus</dt><dd>AI/ML Engineering</dd></div>
          <div><dt>Degree</dt><dd>B.Tech in CSE</dd></div>
          <div><dt>Based in</dt><dd>Kolkata, India</dd></div>
          <div><dt>Graduation</dt><dd>Expected May 2028</dd></div>
        </dl>
        <a href={github} className="portrait" aria-label="Anwesha Baidya on GitHub">
          <Image
            src="/anwesha-avatar.png"
            width={461}
            height={461}
            alt="Illustration of Anwesha with headphones, working on her laptop"
            sizes="(max-width: 639px) 55vw, 294px"
          />
        </a>
      </div>
    </Panel>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="landing">
        <h1><span>Anwesha</span>{" "}<span>Baidya</span></h1>
        <Directory />
      </header>
      <div className="panels mx-auto flex max-w-3xl flex-col gap-12 px-4 md:gap-20 md:px-0">
        <About />
        <Panel id="experience" title="Experience">
          <div className="mx-auto max-w-2xl space-y-4 pb-6">
            {experience.map(({ name, subtitle, detail, href }, index) => (
              <Link key={name} href={href} className="experience-row">
                <Drawing index={index} />
                <div className="relative">
                  <h3 className="mb-1 font-semibold">{name}</h3>
                  <div className="grid text-sm text-gray-600">
                    <span>{subtitle}</span><span>{detail}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Panel>
        <Panel id="projects" title="Projects & Experiments"><Projects /></Panel>
        <Panel id="skills" title="Technical Skills">
          <dl className="mx-auto max-w-2xl divide-y divide-gray-100 pb-6">
            {skills.map(([group, names]) => (
              <div key={group} className="grid gap-2 px-2 py-5 text-sm sm:grid-cols-[10rem_1fr] sm:px-4">
                <dt className="font-medium">{group}</dt>
                <dd className="leading-relaxed text-gray-600">{names}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel id="achievements" title="Achievements">
          <div className="grid gap-3 px-2 pb-6 md:grid-cols-2 md:gap-5">
            {awards.map(award => (
              <details key={award.event} className="award">
                <summary>
                  <Image
                    src={award.photo}
                    alt={award.alt}
                    sizes="(min-width: 768px) 339px, calc(100vw - 84px)"
                    style={{ objectPosition: award.position }}
                  />
                  <span className="award-caption">
                    <span className="block text-sm font-semibold">{award.result}</span>
                    <span className="mt-1 block text-xs text-gray-600">{award.event} · {award.year}</span>
                  </span>
                </summary>
                <p className="px-4 pb-4 text-sm text-gray-600">{award.detail}</p>
              </details>
            ))}
          </div>
        </Panel>
        <Panel id="colophon" title="Colophon">
          <div className="mx-auto max-w-2xl text-sm leading-relaxed text-gray-700 sm:text-center">
            <p className="mb-4 flex items-center gap-3 sm:justify-center">
              <span className="rounded-full border border-neutral-200 px-3 leading-6 shadow-xs">noun</span>
              A note on how a work was made.
            </p>
            <p>I built this portfolio with <a href="https://nextjs.org/">Next.js</a>, TypeScript and <a href="https://tailwindcss.com/">Tailwind CSS</a>. The searchable index, window frames and floating dock take inspiration from <a href="https://arshdeepsingh.me/">Arshdeep Singh’s portfolio</a>.</p>
            <p className="my-8 rounded-lg border border-gray-200 bg-slate-50 p-3">
              <b>Type</b> · WindSong &amp; Geist Sans &nbsp; <b>Icons</b> · Lucide React
            </p>
          </div>
        </Panel>
        <footer className="flex justify-between border-t border-gray-200 py-5 pb-32 text-sm text-gray-500">
          <span>© {new Date().getFullYear()} Anwesha Baidya</span>
          <a className="hover:text-blue-700" href="#top">Back to top ↑</a>
        </footer>
      </div>
      <Dock />
    </main>
  );
}
