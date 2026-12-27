export type ProjectCategory = "Web & Full-Stack" | "Game Dev" | "IoT & Systems";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  accent: string;
  accentText?: string;
  stack: string[];
  highlights: string[];
  githubUrl?: string;
  status: string;
}

export const PROFILE = {
  name: "Lake Arderne",
  firstName: "Lake",
  role: "Software Developer & Game Creator",
  school: "Da Vinci College",
  location: "The Netherlands (CET)",
  email: "lakearderne@gmail.com",
  github: "https://github.com/cholwick",
  linkedin: "https://www.linkedin.com/in/lake-arderne-477021339/",
  bio: "I'm a Software Development student at Da Vinci College who loves building things that feel alive — from full-stack web apps and smart energy dashboards to procedural Godot games and local AI experiments.",
  statusBadge: "Da Vinci College • Building for 2026–2027",
};

export const MARQUEE_ITEMS = [
  "NEXT.JS",
  "REACT 19",
  "TYPESCRIPT",
  "GODOT ENGINE",
  "C# & .NET",
  "EXPRESS.JS",
  "PYTHON",
  "HIVEMQ / MQTT",
  "DOCKER",
  "TILED MAPS",
  "JAVA",
  "LOCAL AI / OLLAMA",
];

export const PROJECTS: Project[] = [
  {
    id: "e-solutions-dashboard",
    title: "E-Solutions Energy Dashboard",
    tagline: "Smart dashboard for real-time energy-loss monitoring.",
    description:
      "Built as part of the 2026–2027 Da Vinci College Innovation Projects. Designed to turn raw measurements from an energy-loss sensing system into clear, actionable insights with smart features and IoT connectivity.",
    category: "IoT & Systems",
    year: "2026–2027",
    accent: "#FFD426",
    accentText: "#111118",
    stack: ["Dashboard UI", "IoT Telemetry", "HiveMQ / MQTT", "Data Viz"],
    highlights: [
      "Designed for live monitoring of energy-loss sensor streams",
      "Smart diagnostic features to spot anomalies and waste quickly",
      "Built in a collaborative innovation-project setting at Da Vinci College",
    ],
    githubUrl: "https://github.com/BlackBerry079/E-solutions_project_Dashboard",
    status: "Innovation Project",
  },
  {
    id: "personal-finance-tracker",
    title: "Personal Finance Tracker",
    tagline: "Full-stack spending visualizer with PDF statement parsing.",
    description:
      "A complete client-server web application that lets you upload PDF bank statements, extracts transactions automatically on the backend, and turns them into interactive financial charts.",
    category: "Web & Full-Stack",
    year: "2026",
    accent: "#C8FF00",
    accentText: "#111118",
    stack: ["React 19", "Recharts", "Express 5", "Multer", "PDFReader"],
    highlights: [
      "Automated PDF upload & transaction extraction pipeline with Multer + PDFReader",
      "Interactive spending charts and breakdowns powered by Recharts",
      "Clean React client paired with a RESTful Node.js & Express 5 backend",
    ],
    status: "Full-Stack App",
  },
  {
    id: "dcgame",
    title: "DCGame",
    tagline: "2D Godot game with procedural world generation.",
    description:
      "An indie game built in Godot Engine featuring custom procedural world generation (random_world_gen), modular scene architecture, custom art assets, and interactive gameplay scripts.",
    category: "Game Dev",
    year: "2026",
    accent: "#FF3B8D",
    accentText: "#FFFFFF",
    stack: ["Godot Engine", "GDScript", "Procedural Gen", "2D Scenes"],
    highlights: [
      "Custom random world generation system for replayable exploration",
      "Cleanly structured scenes, scripts, and custom asset pipeline",
      "Modular GDScript architecture for fast gameplay prototyping",
    ],
    status: "Indie Game",
  },
  {
    id: "dungeon-project",
    title: "Dungeon Project",
    tagline: "Top-down 2D dungeon tilesets & level design.",
    description:
      "A dedicated level-design and world-building project crafted with Tiled, focusing on modular .tsx dungeon tilesets, atmospheric room layouts, and game-ready tilemap exports.",
    category: "Game Dev",
    year: "2026",
    accent: "#8B5CF6",
    accentText: "#FFFFFF",
    stack: ["Tiled Editor", "TSX Tilesets", "Level Design", "2D Game Art"],
    highlights: [
      "Modular tileset architecture for rapid dungeon room iteration",
      "Structured map sessions ready for integration into 2D engines",
      "Focuses on readability, pacing, and classic dungeon-crawler flow",
    ],
    status: "Level Design",
  },
  {
    id: "haven",
    title: "Haven & C# Projects",
    tagline: "Object-oriented C# / .NET applications in Visual Studio.",
    description:
      "A collection of C# and .NET solutions — including Haven — exploring clean software architecture, strong typing, desktop & backend tooling, and core engineering fundamentals.",
    category: "IoT & Systems",
    year: "2025–2026",
    accent: "#FF5C35",
    accentText: "#FFFFFF",
    stack: ["C#", ".NET", "Visual Studio", "OOP"],
    highlights: [
      "Modern .slnx .NET solution structure with modular components",
      "Strong focus on maintainable object-oriented design patterns",
      "Paired with Java (Greenfoot / OpenJFX) and Python scripting experience",
    ],
    status: "Systems & OOP",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Web & Full-Stack",
    color: "#2D5BFF",
    textColor: "#FFFFFF",
    items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Node.js", "Express 5", "Recharts"],
  },
  {
    title: "Game Development",
    color: "#FF3B8D",
    textColor: "#FFFFFF",
    items: ["Godot Engine", "GDScript", "Procedural Generation", "Tiled Maps", "Greenfoot"],
  },
  {
    title: "Languages & Systems",
    color: "#FFD426",
    textColor: "#111118",
    items: ["C# / .NET", "Java", "Python", "JavaScript", "Git & GitHub"],
  },
  {
    title: "IoT & DevOps",
    color: "#C8FF00",
    textColor: "#111118",
    items: ["HiveMQ / MQTT", "Docker", "REST APIs", "VS Code & Visual Studio", "Linux & CLI"],
  },
  {
    title: "AI & Agentic Workflows",
    color: "#FF5C35",
    textColor: "#FFFFFF",
    featured: true,
    items: [
      "Agentic Coding (Antigravity & Claude)",
      "Prompt & Context Engineering",
      "Ollama & Local LLMs",
      "AI-Assisted Prototyping",
      "Automated Workflows",
      "AI Code Review & Debugging",
      "GitHub Copilot",
    ],
  },
];

export const CERTIFICATES = [
  {
    id: "skills-heroes-webdeveloper-2026",
    title: "Skills Heroes — Webdeveloper 2026–2027",
    issuer: "WorldSkills Netherlands",
    date: "8–10 December 2026",
    institution: "Representing ROC Da Vinci College",
    badge: "National Vocational Competition",
    description:
      "Official certificate for competing in the Skills Heroes Webdeveloper 2026–2027 qualification competition organized by WorldSkills Netherlands, representing ROC Da Vinci College in timed real-world web development challenges.",
    pdfPath: "/certificates/Skills_Heroes_Certificaat_Webdeveloper_2026.pdf",
    accent: "#FFD426",
  },
];
