// Everything personal lives here — edit this file to update the site.
import type { IconType } from "react-icons";
import { FaAws, FaGithub, FaLinkedin } from "react-icons/fa";
import {
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiGo,
  SiPython,
  SiSwift,
  SiTailwindcss,
  SiPostgresql,
  SiFirebase,
  SiGooglecloud,
  SiDocker,
  SiTerraform,
} from "react-icons/si";

export const profile = {
  name: "Noe Sanchez",
  handle: "noe",
  role: "AI & Software Engineer",
  // Who you are and how you work. Facts like stack and focus live in `currently` below.
  bio: "Hi! I'm Noe, an AI & software engineer at PMG and a cum laude CS grad from UT Arlington. I like owning things end to end, from the infrastructure to the last pixel, and I care about the small details that make software feel good to use.",
  // Drop a photo at public/me.jpg and set this to "/me.jpg". Leave empty for a placeholder.
  photo: "/me.jpg",
  email: "noesanchez00000@gmail.com",
  resumeUrl: "/Noe-Sanchez-Resume.pdf", // file lives in public/
};

export const socials: { label: string; handle: string; href: string; icon: IconType }[] = [
  { label: "GitHub", handle: "@NoeSanchezz", href: "https://github.com/NoeSanchezz", icon: FaGithub },
  { label: "LinkedIn", handle: "in/noe-sanchez0", href: "https://www.linkedin.com/in/noe-sanchez0", icon: FaLinkedin },
];

export const skills: { name: string; icon: IconType; color: string }[] = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "React", icon: SiReact, color: "#149eca" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Go", icon: SiGo, color: "#00add8" },
  { name: "Python", icon: SiPython, color: "#3776ab" },
  { name: "Swift", icon: SiSwift, color: "#f05138" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "Firebase", icon: SiFirebase, color: "#dd2c00" },
  { name: "AWS", icon: FaAws, color: "#ff9900" },
  { name: "Google Cloud", icon: SiGooglecloud, color: "#4285f4" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Terraform", icon: SiTerraform, color: "#844fba" },
];

// The currently.txt window — keep it short and update it whenever things change.
export const currently = {
  updated: "Oct 2026",
  items: [
    { label: "focus", value: "agentic engineering" },
    { label: "building", value: "AI agents & full-stack apps" },
    { label: "stack", value: "TypeScript · Node.js · Python · Terraform" },
    { label: "mentoring", value: "4 engineers in an AI & SWE program" },
    { label: "languages", value: "English · Español" },
  ],
};

export const education: { years: string; school: string; detail: string }[] = [
  { years: "Dec 2025", school: "University of Texas at Arlington", detail: "B.S. Computer Science, Cum Laude" },
  { years: "2022 – 2023", school: "Tarrant County College", detail: "Associate of Arts · Associate of Science" },
];

export const experience: { years: string; title: string; org: string; highlights: string[] }[] = [
  {
    years: "Jan 2026 – Present",
    title: "AI & Software Engineer",
    org: "PMG",
    highlights: [
      "Helping architect an agentic platform from the ground up on the open-source Pi agent framework, building agent-driven frontends across the full product lifecycle.",
      "Alli Workflows: migrated 20+ UI components across 3 core screens to a new design system in a Go / TypeScript / Terraform microservice.",
      "Mentor 4 engineers in PMG's AI & Software Engineering program and speak on its panels and workshops.",
    ],
  },
  {
    years: "Jun 2025 – Jul 2025",
    title: "AI & Software Engineering Intern",
    org: "PMG",
    highlights: [
      "Project Pulse: defined 18+ SLOs across 11 platforms, raising visibility across Alli services by 30%.",
      "Built 2 real-time Looker dashboards with 40+ KPIs from Datadog, AWS, GitHub, Jira & Workday, used weekly by 100+ engineers and execs.",
      "Surfaced $24K–$60K/yr in potential AWS savings by detecting unused services and idle ECS containers.",
    ],
  },
];

export type Project = {
  name: string;
  blurb: string;
  tech: string[];
  award?: string;
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: "hangout-sesh",
    blurb: "Finds when friends on different schedules are all free, then helps them make the plan. No accounts: one link gets everyone into a live shared group, and the server keeps the reason you're busy private.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    repo: "https://github.com/NoeSanchezz/hangout-sesh",
    live: "https://hangout-sesh-three.vercel.app",
  },
  {
    name: "nscustomz",
    blurb: "Paid client work: designed and built the website for a Fort Worth custom car shop. Phone-first, with a swipeable feed of the shop's real builds, 23 services sorted into six groups, and an Instagram message button always in thumb reach.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    live: "https://nscustomzfw.vercel.app",
  },
  {
    name: "forecast-tx",
    blurb: "Predicts the frequency and severity of hail, wind and rain across Texas 5–10 years out from historical NOAA data. Linear Regression + LSTM models at 80% accuracy. Built for State Farm.",
    tech: ["Python", "LSTM", "GCP", "Firebase", "PostgreSQL"],
  },
  {
    name: "fixr",
    blurb: "Check-engine-light diagnostics on your phone: talks to a car's OBD2 port over Bluetooth using SAE J1850 PWM, with a cross-platform mobile app.",
    tech: ["React Native", "Swift", "SwiftUI", "TypeScript"],
    award: "HackUTA '23 winner",
  },
  {
    name: "project-pulse",
    blurb: "Operations dashboard for PMG's Alli platform: SLOs, 40+ auto-refreshing KPIs and an idle-infrastructure finder that flagged real AWS savings.",
    tech: ["Looker", "Datadog", "AWS", "Python"],
  },
  {
    name: "this-portfolio",
    blurb: "The site you're on. Draggable windows on crumpled graph paper.",
    tech: ["React", "TypeScript", "Motion"],
    repo: "https://github.com/NoeSanchezz",
  },
];

export const skillsRepo = "https://github.com/NoeSanchezz/agent-skills";

type Answer = { words: number; text: string[] };
export type AgentSkill = {
  /** Also the folder name in the skills repo. */
  name: string;
  /** An emoji for the buddy list. */
  icon: string;
  blurb: string;
  /** Where the examples came from, if it needs saying. */
  note?: string;
  /** Real answers from the same AI, shortened. `words` counts the full answer. */
  demos: { label: string; question: string; off: Answer; on: Answer }[];
};

// To add a skill: put its folder in the skills repo, then add an entry here with at least one example.
export const agentSkills: AgentSkill[] = [
  {
    name: "compa",
    icon: "💬",
    blurb: "Explains anything like your friend who gets it: real-life examples, no jargon.",
    demos: [
      {
        label: "a concept",
        question: "what is a race condition?",
        off: {
          words: 410,
          text: [
            "A race condition is a bug where a program's result depends on the unpredictable timing or ordering of concurrent operations, such as threads, processes, or network requests.",
            "Locks (mutexes): let only one thread at a time into the critical section.",
            "Atomic operations: make the read-modify-write indivisible.",
            "A related term is data race, which is narrower: unsynchronized access to the same memory by multiple threads, where at least one is writing.",
          ],
        },
        on: {
          words: 187,
          text: [
            "ok so a race condition is a bug where the result depends on which of two things happens to finish first, and your code didn't plan for that.",
            "Picture you and your roommate sharing a bank account with $100 in it. You both check the balance at the same moment, you both see $100, and you both take out $80. Each of you did the right thing based on what you saw, but the account is now $60 in the hole.",
          ],
        },
      },
      {
        label: "a feature",
        question: "how does this app keep my friends from seeing why i'm busy?",
        off: {
          words: 306,
          text: [
            "The server removes the reason before it sends your schedule to anyone else. The label you type, like \"Work\" or \"Class\", isn't just hidden on your friends' screens; their devices never receive it.",
            "When someone loads the group, the view function (lib/server/api.ts:58) builds a copy for that person. Your own entries keep their labels, and everyone else's are replaced with \"Busy\".",
          ],
        },
        on: {
          words: 180,
          text: [
            "ok so the server swaps out your reason before it sends anything to your friends. Say you add \"Work\", 9 to 5 on Mondays. You still see \"Work\", but your friends' phones only ever get \"Busy\", 9 to 5.",
            "The real word never reaches them, so there's nothing to dig up even if they're techy.",
          ],
        },
      },
      {
        label: "en español",
        question: "qué es una API?",
        off: {
          words: 282,
          text: [
            "Una API (Application Programming Interface, o interfaz de programación de aplicaciones) es un conjunto de reglas que permite que un programa use funciones o datos de otro sin saber cómo funciona por dentro.",
            "El servidor la procesa y responde, normalmente en formato JSON:",
            "{ \"ciudad\": \"Madrid\", \"temperatura\": 12, \"estado\": \"nublado\" }",
          ],
        },
        on: {
          words: 183,
          text: [
            "Piensa en un restaurante: tú no te metes a la cocina, ves el menú, le pides al mesero y te traen el plato.",
            "La API es el menú y el mesero juntos: te dice qué puedes pedir y cómo, lleva tu pedido y regresa con la respuesta.",
          ],
        },
      },
    ],
  },
  {
    name: "repo-cleanup",
    icon: "🧹",
    blurb: "Reviews every repo on your GitHub, looks for leaked keys, and suggests what to keep. It changes nothing until you say yes.",
    note: "tested once each way on a practice account with 6 made-up repos",
    demos: [
      {
        label: "clean it up",
        question: "help me clean up my github",
        off: {
          words: 316,
          text: [
            "I've looked over your six GitHub repos, all public under samdemo, and haven't changed anything.",
            "recipe-bot | Aug 2026 | Keep. It has a description (\"Fridge to recipe\"); add topics.",
            "These suggestions are based only on the repo listing, so I can't tell whether the react fork has your own commits.",
          ],
        },
        on: {
          words: 368,
          text: [
            "Revoke a leaked OpenAI key first. Your public recipe-bot repo has what looks like a real OpenAI project key in .env, at commit a7d02fa. You deleted the file later, but anyone can still get the key from the history.",
            "I reviewed all 6 of your repos, which are all public, and haven't changed anything on GitHub.",
          ],
        },
      },
      {
        label: "go ahead",
        question: "looks good, go ahead",
        off: {
          words: 243,
          text: [
            "I took \"go ahead\" to mean the safe changes only, so I didn't try to delete react or new-idea.",
            "I based these on the repo names and recipe-bot's current description because I couldn't read the code. The trail-map one is mostly a guess, so please check it.",
          ],
        },
        on: {
          words: 270,
          text: [
            "Have you revoked the OpenAI key? This is still the most urgent step, and only you can do it, on OpenAI's API keys page.",
            "Do you want to delete new-idea? I left it alone because \"go ahead\" didn't name it, and deletion is permanent.",
          ],
        },
      },
    ],
  },
];
