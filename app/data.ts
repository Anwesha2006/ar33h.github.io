import daksh from "../public/achievements/daksh.jpg";
import tcs from "../public/achievements/tcs.jpg";
import encode from "../public/achievements/encode.jpg";
import sih from "../public/achievements/sih.jpg";
import ideon from "../public/achievements/ieee-ideon.jpg";

export const github = "https://github.com/Anwesha2006";
export const discordId = "1387476815802798155";
export const linkedin = "https://www.linkedin.com/in/anwesha-baidya-b6a563348/";
export const email = "Anwesha.birati@gmail.com";
export const medium = "https://medium.com/@anwesha.birati";

export const projects = [
  {
    name: "PromptShield",
    field: "LLM security",
    description: "I built a reverse proxy that checks prompts for injection attempts and masks sensitive data before it reaches a language model. A browser extension and dashboard show what the proxy flagged.",
    stack: "Node.js, Express, MongoDB, Ollama",
    href: "https://portfolio-v2-iota-eight-90.vercel.app/work/promptshield",
    source: null,
  },
  {
    name: "MindPulse",
    field: "Conversational AI",
    description: "MindPulse turns short conversations into a mood journal. I built a FastAPI backend that uses Groq and LangChain to identify recurring themes and show how moods change over time.",
    stack: "Python, FastAPI, LangChain, TypeScript, SQLite",
    href: "https://mind-pulse-kappa.vercel.app/",
    source: github + "/MindPulse",
  },
  {
    name: "EscrowGig",
    field: "Smart contracts",
    description: "I built a freelance escrow app on Stellar Testnet. Clients fund milestones through Freighter Wallet, and a Soroban contract written in Rust handles payments as the work progresses.",
    stack: "React, Rust, Soroban, JavaScript, WASM",
    href: "https://es-crow-gig-opjw.vercel.app/",
    source: github + "/EsCrowGig",
  },
];

export const skills = [
  ["AI, ML & agents", "LangChain, LangGraph, pandas, NumPy"],
  ["Languages", "Python, C, C++, JavaScript, TypeScript, SQL, HTML5, CSS3"],
  ["Frameworks", "Flask, FastAPI, Streamlit, React, Next.js, Node.js, Express, Tailwind CSS"],
  ["Databases", "PostgreSQL, MongoDB, SQLite"],
  ["Developer tools", "Git, GitHub, Postman, VS Code, npm, Docker, CI/CD"],
];

export const awards = [
  {
    event: "Daksh", year: 2026, result: "1st place",
    detail: "Annual techno-management festival at Heritage Institute of Technology, Kolkata.",
    photo: daksh, position: "50% 100%", alt: "Daksh certificates of achievement for the winning AI ProtoSprint team",
  },
  {
    event: "TCS Hackathon", year: 2026, result: "2nd runner-up",
    detail: "Cybersecurity track in a hackathon with 200 participants.",
    photo: tcs, position: "50% 39%", alt: "Gold book-shaped Cyber Security Hackathon trophy",
  },
  {
    event: "EnCode", year: 2026, result: "Top 10 finalist",
    detail: "Selected from 500+ teams at IIT Guwahati’s innovation challenge with Little Hope Foundation.",
    photo: encode, position: "50% 68%", alt: "Team IAura with their EnCode banner at IIT Guwahati",
  },
  {
    event: "Smart India Hackathon", year: 2025, result: "National qualifier",
    detail: "Qualified among 1,500+ teams with a smart curriculum and attendance app.",
    photo: sih, position: "50% 49%", alt: "Internal SIH hackathon participation certificates beside a laptop",
  },
  {
    event: "IEEE Ideon", year: 2025, result: "3rd place",
    detail: "Technical event held by the IEEE CIS and CS Student Chapter to celebrate IEEE Day.",
    photo: ideon, position: "50% 12%", alt: "Team receiving a certificate on stage at IEEE Ideon",
  },
];
