import type { Job } from "@/lib/resume";

export const introEn =
  "Mid-level software engineer. I came up through networking, technical support, operations, and full-stack product work. These days I build agent harnesses and protocols (ACP, A2A, MCP): isolated runtimes, messages sent as the user, a human review before anything goes out, and computer-use VMs. I ship logistics systems in React, Angular, TypeScript, and C#/.NET, with WhatsApp plus voice and text AI inside operational workflows.";

export const jobsEn: Job[] = [
  {
    period: "Jul 2026 — present",
    icon: "code",
    short: "2026 →",
    accent: "#00c972",
    role: "Mid-level full-stack software engineer",
    company: "Lemar Transportes",
    place: "São Paulo · on-site",
    note: "Promoted from full-stack engineer",
    current: true,
    bullets: [
      "Own delivery of internal logistics systems (React, Angular, TypeScript, C#/.NET)",
      "WhatsApp integrations, and voice and text AI inside operational workflows",
      "Performance work on high-volume data grids; spec-driven delivery with Claude Code and Codex",
    ],
  },
  {
    period: "Jan — Jul 2026",
    icon: "code",
    short: "2026",
    accent: "#34d399",
    role: "Full-stack software engineer",
    company: "Lemar Transportes",
    place: "São Paulo · on-site",
    bullets: [
      "Interfaces in React, Angular, and TypeScript, with reusable components",
      "C#/.NET APIs and WhatsApp for operational communication",
      "Filters, data grids, and dashboards; Git, branches, and release tracking",
    ],
  },
  {
    period: "Nov 2024 — Oct 2025",
    icon: "home",
    short: "2024–25",
    accent: "#fb7185",
    role: "Mid-level real-time workforce analyst",
    company: "Airbnb, via Foundever",
    place: "Portugal · remote",
    bullets: [
      "Team planning and real-time staffing for Airbnb Portugal support, holding service levels and resource allocation",
    ],
  },
  {
    period: "May — Nov 2024",
    icon: "plane",
    short: "2024",
    accent: "#60a5fa",
    role: "Real-time workforce analyst",
    company: "eDreams ODIGEO, via Foundever",
    place: "Portugal · remote",
    bullets: [
      "Intraday performance monitoring and SLA coverage across operations; flagged recurring process issues and proposed fixes",
    ],
  },
  {
    period: "Feb 2023 — May 2024",
    icon: "scale",
    short: "2023–24",
    accent: "#f472b6",
    role: "Resolutions specialist",
    company: "Airbnb, via Foundever",
    place: "São Paulo",
    bullets: ["Investigated and mediated disputes on the platform and issued final decisions to users"],
  },
  {
    period: "Jun 2021 — Jan 2023",
    icon: "headset",
    short: "2021–23",
    accent: "#38bdf8",
    role: "Technical support analyst",
    company: "Dell Technologies, via Foundever",
    place: "São Paulo",
    bullets: ["Diagnosed issues over chat and handled tickets for Dell end users"],
  },
  {
    period: "Jun 2019 — Dec 2020",
    icon: "network",
    short: "2019–20",
    accent: "#fb923c",
    role: "Network technician",
    company: "Me Liga.net, internet provider",
    place: "São Paulo",
    bullets: [
      "Network infrastructure for more than 500 customers, at 99.5% availability",
      "More than 100 fiber installs, and 25% fewer support calls through preventive maintenance",
    ],
  },
];

export const skillsEn: { group: string; items: string }[] = [
  { group: "Languages", items: "Python, TypeScript, C#, JavaScript, SQL, Bash" },
  { group: "Front-end", items: "React, Next.js, Angular, Electron, Tailwind" },
  { group: "Mobile", items: "Kotlin, Jetpack Compose" },
  { group: "Back-end", items: "FastAPI, ASP.NET Core, Django, REST, WebSockets" },
  { group: "Agents", items: "MCP, Cursor, Claude, Codex, Grok" },
  { group: "Data", items: "PostgreSQL, Supabase, SQL Server, SQLite, MongoDB, Redis" },
  { group: "DevOps and cloud", items: "Docker, AWS, Linux, GitHub Actions, Nginx, Stripe" },
  { group: "Games", items: "Unreal Engine 5, Blueprints, Blender 3D, FMOD" },
];

export const certsEn = [
  { by: "Red Hat", items: "RH124, DO188 (Podman), and DO457 (Ansible)", when: "Dec 2025" },
  { by: "AWS Academy", items: "Cloud Security and Cloud Architecting", when: "Dec 2025" },
  { by: "AWS Academy", items: "Cloud Foundations", when: "Oct 2022" },
];

export const educationEn = {
  school: "Faculdade Impacta de Tecnologia",
  degree: "B.S. in Information Systems",
  period: "Jan 2022 — Dec 2025 · completed",
  capstone: "Capstone: a CMS with AI-written SEO, in Python, Next.js, FastAPI, and LLMs (OpenAI, Groq)",
};

export const languagesEn = [
  { name: "Portuguese", level: "native", score: 100 },
  { name: "English", level: "fluent", score: 88 },
  { name: "Spanish", level: "intermediate", score: 55 },
];
