"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "./data";

function Wordmark({ name }: { name: string }) {
  if (name === "MindPulse") return (
    <svg viewBox="0 0 160 88" aria-hidden="true">
      <path d="M9 31H50Q55 31 58 24T65 31L72 47Q75 55 78 34L83 11Q85 2 89 18L94 34Q97 41 102 31H151" fill="none" stroke="#13857a" strokeWidth="4" strokeLinecap="round" />
      <text x="80" y="76" fill="#163533" fontSize="28" letterSpacing="-1.5" textAnchor="middle" fontWeight="650">MindPulse</text>
    </svg>
  );
  if (name === "PromptShield") return (
    <svg viewBox="0 0 160 88" aria-hidden="true">
      <path d="M80 5L101 13V29Q100 42 80 50Q60 42 59 29V13Z" fill="#5956cb" />
      <path d="M70 20L77 27L70 34M82 34H92" fill="none" stroke="white" strokeWidth="4" strokeLinejoin="round" />
      <text x="80" y="76" fill="#232345" fontSize="24" textAnchor="middle" fontWeight="650" letterSpacing="-1">PromptShield</text>
    </svg>
  );
  return (
    <svg viewBox="0 0 160 88" aria-hidden="true">
      <g fill="none" strokeWidth="6" transform="rotate(-34 80 27)">
        <rect x="50" y="16" width="36" height="22" rx="11" stroke="#2860b5"/>
        <rect x="74" y="16" width="36" height="22" rx="11" stroke="#e58232"/>
      </g>
      <text x="80" y="76" fill="#183764" fontSize="28" letterSpacing="-1.5" fontWeight="700" textAnchor="middle">Escrow<tspan fill="#df721c">Gig</tspan></text>
    </svg>
  );
}

export default function Projects() {
  const [active, setActive] = useState(1);
  const touch = useRef<number | null>(null);
  const current = projects[active];
  const step = (direction: number) => setActive(i => (i + direction + projects.length) % projects.length);

  return (
    <div role="region" aria-label="Project gallery" aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}>
      <div className="rail"
        onTouchStart={event => { touch.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          if (touch.current === null) return;
          const distance = event.changedTouches[0].clientX - touch.current;
          if (Math.abs(distance) > 48) step(distance < 0 ? 1 : -1);
          touch.current = null;
        }}>
        <button className="change left-0" aria-label="Previous project" onClick={() => step(-1)}><ChevronLeft size={16} /></button>
        {projects.map(({ name }, index) => {
          const count = projects.length;
          const middle = Math.floor(count / 2);
          const position = (index - active + middle + count) % count - middle;
          if (Math.abs(position) > 1) return null;
          if (position === 0) {
            return (
              <a key={name} className="wordmark grid place-items-center" data-position={position}
                href={current.href} target="_blank" rel="noreferrer" aria-label={`Open ${name}`}>
                <Wordmark name={name} />
              </a>
            );
          }
          return (
            <button key={name} className="wordmark" data-position={position}
              onClick={() => setActive(index)} aria-label={name}>
              <Wordmark name={name} />
            </button>
          );
        })}
        <button className="change right-0" aria-label="Next project" onClick={() => step(1)}><ChevronRight size={16} /></button>
      </div>
      <div className="text-center text-gray-600" aria-live="polite" aria-atomic="true">
        <div key={current.name} className="project-details">
          <h3 className="sr-only">{current.name}</h3>
          <p className="mb-4 px-4">{current.description}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium">
            <span className="rounded-full border border-gray-200 px-4 py-1 shadow-xs">{current.field}</span>
            <a href={current.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:underline">
              {current.source ? "Live demo" : "Case study"}<ArrowUpRight size={14} />
            </a>
            {current.source && <a href={current.source} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>}
          </div>
        </div>
      </div>
    </div>
  );
}
