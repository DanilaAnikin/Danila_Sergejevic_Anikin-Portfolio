import type { Dictionary } from "../types";

export const en: Dictionary = {
  name: "Danila Sergejevič Anikin",
  meta: {
    title: "Danila Sergejevič Anikin, senior full-stack developer in Prague",
    description:
      "Senior full-stack developer in Prague. I build LLM agent systems with spend caps, sandboxes and human approval, and run them on infrastructure I operate myself.",
  },
  skipLink: "Skip to content",
  languageLabel: "Language",
  role: "Senior full-stack developer for AI and integrations in Prague",
  intro: [
    "I build systems in which LLM agents do real work, together with the parts that keep them cheap and safe to run: spend caps, sandboxes, test gates, and a human approval step wherever a mistake would be expensive.",
    "Most of it runs on one mini-PC at home that I set up and operate myself. It also served you this page.",
    "I work at TAXY as a senior full-stack developer for AI and integrations, and at Cloudinfrastack as a software engineer and AI solutions developer. I study Applied Informatics at the Prague University of Economics and Business.",
  ],
  trace: {
    title: "How this page reached you",
    note: "Measured in your browser just now",
    hops: { browser: "Your browser", edge: "Cloudflare", tunnel: "Tunnel", router: "Traefik", app: "Next.js" },
    tunnel: "Outbound only",
    router: "About ten domains",
    connect: "Connection",
    firstByte: "First byte",
    download: "Download",
    transferred: "Transferred",
    reused: "Reused",
  },
  links: {
    email: "Email",
    cv: "CV (PDF)",
    copy: "Copy",
    copied: "Copied",
  },
  sections: {
    work: "Selected work",
    more: "Other projects",
    experience: "Experience",
    education: "Education",
    tools: "Tools",
    about: "About",
    contact: "Contact",
  },
  labels: {
    private: "Private",
    stack: "Stack",
    present: "now",
    gateLegend: "Highlighted steps can stop the run.",
  },
  featured: {
    perennial: {
      summary: "An autonomous software factory. A one-line wish goes in, a reviewed pull request comes out.",
      body: "Every attempt is metered. Spend is capped per attempt, per project and per month, and when a cap is reached the work is parked instead of running over budget.",
      flow: {
        caption: "From a wish to a pull request.",
        steps: [
          { label: "Wish", note: "One line describing the change" },
          { label: "Manager", note: "Writes the spec" },
          { label: "Architect", note: "Splits the spec into a dependency graph of tasks" },
          { label: "Workers", note: "Build the tasks in parallel, each in its own git worktree", many: true },
          { label: "Judge and e2e tester", note: "Review and test the result", gate: true },
          { label: "Pull request", note: "Opened only when both pass" },
        ],
      },
      facts: [
        { term: "Volume", detail: "41,377 agent attempts across 7 repositories, $44 in total" },
        { term: "Output", detail: "77 pull requests opened, 25 merged" },
        { term: "Budget", detail: "Caps per attempt, per project and per month" },
      ],
    },
    ripieno: {
      summary: "A commercial multi-agent platform that turns a project brief into a production-ready GitHub repository.",
      body: "Agent teams plan, write, test and deploy the code. The client receives the source, migrations and configuration in their own private repository, with the cost of the run tracked to the cent.",
      flow: {
        caption: "From a brief to a repository.",
        steps: [
          { label: "Brief", note: "A guided interview turns a rough idea into a build specification" },
          { label: "Retrieval", note: "Context scoped to the run and the organisation, from Voyage embeddings and pgvector HNSW search" },
          { label: "Agent teams", note: "Plan, code and merge in isolated sandboxes, with a model chosen for each role", many: true },
          { label: "Quality gates", note: "Migrations run against real PostgreSQL and every test has to pass", gate: true },
          { label: "Delivery", note: "Source, migrations and config land in the client's private repository" },
        ],
      },
      image: {
        alt: "The Ripieno landing page with its headline and sign-up buttons.",
        caption: "The public landing page.",
      },
      facts: [
        { term: "Evaluation", detail: "Evaluation harness, per-role model selection and budget controls" },
        { term: "Resilience", detail: "Retries when an embedding provider hits its rate limit" },
      ],
    },
    mailagent: {
      summary: "An inbox agent for 15 mailboxes. It drafts replies, but it cannot send one without me.",
      body: "The model starts every message with no tools at all and can reach only the thread it is answering. The decisions that matter are made in code or by a person.",
      flow: {
        caption: "What happens to one incoming email.",
        steps: [
          { label: "Incoming email", note: "From one of 15 watched mailboxes" },
          { label: "Headless session", note: "A fresh LLM session for this message, with no built-in tools" },
          { label: "Scoped MCP server", note: "A token that grants this one thread and the knowledge base; cited sources are verified" },
          { label: "Policy gate", note: "Code decides whether to reply, ignore or escalate", gate: true },
          { label: "Telegram", note: "I approve, edit or reject the draft", gate: true },
          { label: "Sent", note: "Only after approval" },
        ],
      },
      facts: [{ term: "Isolation", detail: "Docker with a read-only root filesystem and every capability dropped" }],
    },
    faktura: {
      summary: "Invoicing that follows Czech accounting rules.",
      body: "Issued documents are immutable. It handles number series per document type, VAT regimes, advance and tax-payment documents, Czech National Bank exchange rates, and Czech and English PDFs with SPAYD and EPC payment QR codes.",
      image: {
        alt: "Faktura dashboard with a list of recent invoices; client names and amounts are blurred.",
        caption: "The dashboard, with client data blurred.",
      },
      facts: [
        { term: "Tests", detail: "261 tests, plus a browser smoke run against a real database" },
        { term: "Operations", detail: "Separate PDF and job workers, automated backups, retention and restore drills" },
      ],
    },
    homelab: {
      summary: "Production hosting for my products on a single mini-PC. It replaced Vercel, Supabase Cloud, Railway and Resend.",
      body: "It runs Freio, Ripieno, the Lokwave family, GorillaType, Classio and this site. Nothing on it listens on a public port; the trace at the top of this page is the path your request took to reach it.",
      stack: {
        caption: "What runs on the one machine. The highlighted layer is the only way in.",
        layers: [
          { label: "Products", items: ["Freio", "Ripieno", "Lokwave", "GorillaType", "Classio", "anikin.cz"] },
          { label: "Platform", items: ["Dokploy", "Traefik", "Supabase per app", "Own SMTP"] },
          { label: "Network", items: ["Cloudflare Tunnel", "No open ports"], gate: true },
          { label: "Hardware", items: ["Lenovo M920q", "Intel Core i7-9700T", "32 GB RAM", "1 TB NVMe"] },
        ],
      },
      facts: [
        { term: "Scale", detail: "66 containers serving about ten production domains" },
        { term: "Self-healing", detail: "Uptime Kuma and Prometheus alerts go to an agent built on Claude" },
        { term: "Backups", detail: "Encrypted every night to Cloudflare R2, with a restore drill every week" },
      ],
    },
  },
  index: {
    frem: "A pipeline from script to published YouTube video: an LLM writes the script, narration comes with word-level timestamps, generated images are placed against them, ffmpeg renders on the server's integrated GPU and the upload is scheduled. 277 videos and 60,576 views so far.",
    terminal: "Browser terminals for the home server: real PTYs over a binary WebSocket, tmux sessions that survive restarts, and recorded sessions with full-text search. Passkeys, TOTP and expiring read-only share links.",
    outreach: "Runs cold outreach and replies for six local-business brands without supervision, through my own mail server, with hard daily caps and a hand-off to a person after four replies. 1,110 emails since July 2026.",
    jarvis: "A hands-free voice agent for Linux with MCP tools for the shell, browser, filesystem and desktop. Every tool call is classified as safe, confirm or dangerous before it runs. Open source.",
    mimic: "Copy trading. A single worker polls each watched portfolio once for the whole platform and fans trades out to followers, with encrypted keys and per-user isolation. Web, Android and iOS.",
    classio: "A school information system for Czech and Slovak schools: timetables, grades, attendance, homework and messages. Web, iOS and Android, with the data hosted in Czechia.",
    freio: "Preparation for Czech university entrance exams: 1,400 tests and 63,600 questions across seven subjects, scored on the server and covered by 396 test files.",
    lokwave: "One multi-tenant engine behind six products that manage Google Business profiles for Czech industries, from dentists to gyms. AI drafts the review replies and a person approves them.",
    launchhub: "The control plane I run my products from: a web app, a worker, a CLI and an MCP server on one shared core, so a person, a script and an agent trigger exactly the same operation.",
    codescape: "Paste a public GitHub repository and its import graph unfolds from the entry point, with hub files and circular dependencies highlighted. Built at a hackathon.",
    gorillatype: "A typing-speed site with time, word and quote modes, leaderboards, tournaments and clans.",
    daylink: "An offline-first Android voice assistant with AES-256-GCM encrypted data and API tokens kept in the Android Keystore. My secondary-school thesis.",
  },
  experience: {
    taxy: {
      role: "Senior Full-Stack Developer, AI and Integrations",
      place: "Prague, hybrid",
      text: "Development end to end, from design through back end and front end to production, with AI agents across the whole cycle from design to code review and testing. Integrations with external services and third-party APIs, and user support that feeds what production shows straight back into development.",
    },
    cloudinfrastack: {
      role: "Software Engineer and AI Solutions Developer",
      place: "Prague, hybrid",
      text: "AI code generation and applied AI for the construction industry. Kubernetes and AWS infrastructure, Android apps and Linux administration.",
    },
    outlier: {
      role: "AI Training and Software Developer",
      place: "Remote",
      text: "Trained and evaluated AI models on correctness, reasoning and code quality.",
    },
    freelance: {
      role: "Software Developer",
      org: "Freelance",
      place: "Prague, remote",
      text: "Full-stack web applications for clients, from requirements and client communication to deployment.",
    },
    frontend: {
      role: "Frontend Developer, part-time",
      place: "Prague",
      text: "Front-end architecture and features in TypeScript.",
    },
    ddm: {
      role: "Robotics Instructor",
      place: "Prague",
      text: "Taught children the basics of programming and robotics.",
    },
  },
  education: {
    vse: {
      school: "Prague University of Economics and Business",
      programme: "BSc in Applied Informatics, Faculty of Informatics and Statistics",
    },
    gchd: {
      school: "Gymnázium Christiana Dopplera",
      programme: "Mathematics and computer science",
    },
  },
  tools: {
    area: "Area",
    tools: "Tools",
    usedIn: "Used in",
    areas: {
      agents: "Agents and LLMs",
      retrieval: "Retrieval",
      web: "Web and back end",
      python: "Python",
      data: "Data and queues",
      infra: "Linux and hosting",
      cloud: "Cloud",
      observability: "Observability",
      mobile: "Mobile",
      testing: "Testing",
      media: "Media",
    },
  },
  about: [
    "Born in Russia, living in Prague since early childhood. Russian and Czech are my native languages; I work in English and German as well.",
  ],
  contact: "I take on freelance projects in AI engineering, integrations, automation and DevOps.",
  footer: {
    source: "Source code",
    rendered: ({ date, time, cpu, threads, memory, load }) =>
      `This copy was rendered on ${date} at ${time} Prague time by an ${cpu} with ${threads} threads and ${memory} GB of RAM, at a load average of ${load}.`,
  },
};
