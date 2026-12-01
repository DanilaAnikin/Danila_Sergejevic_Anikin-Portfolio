import type { EducationId, ExperienceId, FeaturedId, IndexId, ProjectId, ToolAreaId } from "./types";

export const person = {
  name: "Danila Sergejevič Anikin",
  email: "danila.s.anikin@gmail.com",
  github: "https://github.com/DanilaAnikin",
  linkedin: "https://www.linkedin.com/in/danila-anikin/",
  instagram: "https://instagram.com/danila.s.anikin",
  // Bump ?v= whenever the PDF is regenerated so caches pick up the new file.
  cv: "/cv/danila-anikin-cv.pdf?v=5",
  source: "https://github.com/DanilaAnikin/Danila_Sergejevic_Anikin-Portfolio",
};

type ProjectMeta = {
  name: string;
  /** Public link. Projects without one are private. */
  href?: string;
  stack: string[];
  image?: { src: string; width: number; height: number };
  /** A real screenshot of the live product, shown on its card. */
  preview?: { src: string; width: number; height: number };
};

const screenshot = (name: string) => ({ src: `/projects/${name}.png`, width: 1440, height: 1000 });

export const projects: Record<ProjectId, ProjectMeta> = {
  perennial: {
    name: "Perennial",
    href: "https://farm.anikin.cz/",
    stack: ["TypeScript", "Next.js", "Turborepo", "Drizzle", "PostgreSQL", "pgmq", "LiteLLM", "Docker"],
  },
  ripieno: {
    name: "Ripieno",
    href: "https://www.ripieno.xyz/",
    stack: ["TypeScript", "Next.js", "Drizzle", "PostgreSQL", "pgvector", "Voyage embeddings", "Claude Agent SDK", "Docker", "R2"],
    image: { src: "/projects/ripieno.png", width: 2880, height: 1800 },
  },
  mailagent: {
    name: "Mail agent",
    stack: ["TypeScript", "Node.js", "MCP", "SQLite", "Zod", "Docker", "Telegram Bot API"],
  },
  faktura: {
    name: "Faktura",
    href: "https://faktura.anikin.cz/",
    stack: ["Python", "Django 5.2", "PostgreSQL 17", "WeasyPrint", "pytest", "Playwright", "Docker"],
    image: { src: "/projects/faktura-dashboard.png", width: 1725, height: 816 },
  },
  homelab: {
    name: "Homelab",
    href: "https://github.com/DanilaAnikin/homelab",
    stack: ["Docker", "Dokploy", "Traefik", "Cloudflare Tunnel", "Supabase", "Prometheus", "Grafana", "Loki", "systemd"],
  },
  frem: {
    name: "Frem",
    href: "https://www.youtube.com/@fremmmm",
    stack: ["TypeScript", "Python", "ffmpeg (VAAPI)", "PostgreSQL", "YouTube Data API"],
  },
  terminal: {
    name: "Remote Terminal",
    stack: ["TypeScript", "node-pty", "xterm.js", "WebSocket", "tmux"],
  },
  outreach: {
    name: "Outreach agent",
    stack: ["Python", "PostgreSQL", "Anthropic API", "IMAP / SMTP", "systemd"],
  },
  jarvis: {
    name: "Jarvis",
    href: "https://github.com/DanilaAnikin/jarvis",
    stack: ["TypeScript", "Claude Agent SDK", "MCP", "Whisper"],
  },
  mimic: {
    name: "Mimic",
    href: "https://mimic.anikin.cz/",
    preview: screenshot("mimic"),
    stack: ["Next.js", "PostgreSQL", "Kotlin", "SwiftUI"],
  },
  classio: {
    name: "Classio",
    href: "https://www.classio.cz/",
    preview: screenshot("classio"),
    stack: ["Next.js", "PostgreSQL", "Flutter", "Docker"],
  },
  freio: {
    name: "Freio",
    href: "https://www.freio.cz/",
    preview: screenshot("freio"),
    stack: ["Next.js", "PostgreSQL", "Playwright", "Vitest", "Expo"],
  },
  lokwave: {
    name: "Lokwave",
    href: "https://www.lokwave.cz/",
    preview: screenshot("lokwave"),
    stack: ["Next.js", "Google Business Profile API", "multi-tenant"],
  },
  launchhub: {
    name: "LaunchHub",
    stack: ["Next.js", "Hono", "Drizzle", "Turborepo", "Docker"],
  },
  codescape: {
    name: "Codescape",
    href: "https://github.com/DanilaAnikin/codebase_architecture_visualizer",
    stack: ["Next.js", "TypeScript", "react-force-graph", "Anthropic API"],
  },
  gorillatype: {
    name: "GorillaType",
    href: "https://gorillatype.anikin.cz/",
    preview: screenshot("gorillatype"),
    stack: ["Next.js", "TypeScript"],
  },
  daylink: {
    name: "Daylink",
    href: "https://github.com/DanilaAnikin/Daylink_android_app",
    stack: ["Kotlin", "Jetpack Compose", "Android Keystore"],
  },
};

export const featuredOrder: FeaturedId[] = ["perennial", "ripieno", "mailagent", "faktura", "homelab"];

export const indexOrder: IndexId[] = [
  "frem",
  "terminal",
  "outreach",
  "jarvis",
  "mimic",
  "classio",
  "freio",
  "lokwave",
  "launchhub",
  "codescape",
  "gorillatype",
  "daylink",
];

/** Months as YYYY-MM; a missing end means the position is current. */
export const experience: Array<{ id: ExperienceId; org: string; start: string; end?: string }> = [
  { id: "taxy", org: "TAXY", start: "2026-11" },
  { id: "cloudinfrastack", org: "Cloudinfrastack", start: "2025-04" },
  { id: "outlier", org: "Outlier", start: "2025-03", end: "2025-12" },
  { id: "freelance", org: "Freelance", start: "2023-10", end: "2025-04" },
  { id: "frontend", org: "DENEVY, juno.one", start: "2023-04", end: "2023-09" },
  { id: "ddm", org: "DDM Stodůlky", start: "2022-09", end: "2023-06" },
];

export const education: Array<{ id: EducationId; start: string; end?: string }> = [
  { id: "vse", start: "2026-09" },
  { id: "gchd", start: "2023-09", end: "2026-06" },
];

export const tools: Array<{ area: ToolAreaId; items: string[]; usedIn: Array<ProjectId | ExperienceId> }> = [
  { area: "agents", items: ["Claude Agent SDK", "MCP", "Anthropic API", "LiteLLM"], usedIn: ["ripieno", "perennial", "mailagent", "jarvis", "outreach"] },
  { area: "retrieval", items: ["pgvector (HNSW)", "Voyage embeddings", "MCP knowledge base"], usedIn: ["ripieno", "mailagent"] },
  { area: "web", items: ["TypeScript", "React", "Next.js", "Node.js", "Hono", "Drizzle", "Zod"], usedIn: ["perennial", "ripieno", "mimic", "classio", "terminal", "launchhub"] },
  { area: "python", items: ["Python", "Django", "WeasyPrint"], usedIn: ["faktura", "frem", "outreach"] },
  { area: "data", items: ["PostgreSQL", "pgmq", "SQLite"], usedIn: ["perennial", "ripieno", "faktura", "mailagent"] },
  { area: "infra", items: ["Linux", "systemd", "Docker", "Dokploy", "Traefik", "Cloudflare Tunnel"], usedIn: ["homelab", "terminal", "outreach"] },
  { area: "cloud", items: ["Kubernetes", "AWS"], usedIn: ["cloudinfrastack"] },
  { area: "observability", items: ["Prometheus", "Grafana", "Loki", "Uptime Kuma"], usedIn: ["homelab"] },
  { area: "mobile", items: ["Kotlin", "Jetpack Compose", "SwiftUI", "Flutter"], usedIn: ["daylink", "mimic", "classio", "cloudinfrastack"] },
  { area: "testing", items: ["Playwright", "pytest", "Vitest"], usedIn: ["faktura", "freio"] },
  { area: "media", items: ["ffmpeg (VAAPI)", "YouTube Data API"], usedIn: ["frem"] },
];
