import PasteAppImg from "./assets/PasteAppImg.png";
import XuzuImg from "./assets/XuzuImg.png";
import CallIQImg from "./assets/CallIQImg.png";
import ARFitnessImg from "./assets/ARFitnessImg.png";
import NotifyImg from "./assets/NotifyImg.png";

export const profile = {
  name: "Dhruv Arya",
  role: "Full-Stack Developer",
  email: "aryajiidhruv@gmail.com",
  github: "https://github.com/aryajidhruv",
  linkedin: "https://linkedin.com/in/dhruv-arya-39a3762b1",
};

// Ordered: newest / most impressive work first.
export const projects = [
  {
    title: "CallIQ",
    category: "AI Calling Platform",
    description:
      "An AI-powered outbound calling platform for Indian businesses. An AI voice agent calls contacts, holds real conversations, and delivers instant results with transcripts and sentiment analysis.",
    highlights: [
      "Zustand global state for complex multi-step call workflows",
      "Optimistic UI updates & request deduplication for a lag-free dashboard",
    ],
    tags: ["React", "Node.js", "MongoDB", "Zustand", "Vapi AI"],
    link: "https://aibuisness-murex.vercel.app/",
    image: CallIQImg,
    accent: "from-cyan-500/30 to-blue-600/10",
  },
  {
    title: "AR Fitness",
    category: "Gym & Personal Training Website",
    description:
      "A high-impact website for a strength and fat-loss gym in Delhi. It showcases coaches, training programs and member transformations, and turns visitors into free-trial bookings.",
    highlights: [
      "Interactive before/after physique toggle to show member progress",
      "Program, membership and gallery sections with a one-tap WhatsApp contact",
    ],
    tags: ["React", "Tailwind CSS", "Animations", "Responsive Design"],
    link: "https://ar-fitness-one.vercel.app/",
    image: ARFitnessImg,
    accent: "from-orange-500/30 to-red-600/10",
  },
  {
    title: "Notify",
    category: "Web Monitoring SaaS",
    description:
      "Stop refreshing pages. Paste a link, describe what you're waiting for in one plain sentence, and Notify watches the page and emails you only when a matching update appears.",
    highlights: [
      "Natural-language interests instead of keywords or filters",
      "Tracks government, careers, event and announcement pages, with email alerts",
    ],
    tags: ["React", "Node.js", "Email Alerts", "Tailwind CSS"],
    link: "https://notify-chi-five.vercel.app/",
    image: NotifyImg,
    accent: "from-violet-500/30 to-fuchsia-600/10",
  },
  {
    title: "Xuzu",
    category: "College Website",
    description:
      "My college website, built to give students a clean and easy way to access campus information, resources, and updates in one place.",
    highlights: [
      "Information architecture designed around what students actually need",
      "Responsive on every screen size",
    ],
    tags: ["React", "Tailwind CSS", "Responsive Design"],
    link: "https://www.xuzu.in/",
    image: XuzuImg,
    accent: "from-emerald-500/30 to-teal-600/10",
  },
  {
    title: "PasteApp",
    category: "Developer Tool",
    description:
      "A tool for managing and sharing code snippets efficiently, bridging quick pasting and permanent storage with a clean, distraction-free UI.",
    highlights: [
      "Redux-powered CRUD with Local Storage persistence",
      "One-click copy & share for every snippet",
    ],
    tags: ["React", "Redux", "Tailwind CSS", "Local Storage"],
    link: "https://paste-app-iota-nine.vercel.app/",
    image: PasteAppImg,
    accent: "from-amber-500/30 to-yellow-600/10",
  },
];

// Mirrors the Skills section of the resume.
export const skills = [
  { category: "Languages", tools: ["JavaScript", "Python", "C++"] },
  {
    category: "Frontend",
    tools: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  { category: "Backend", tools: ["Node.js", "Express", "REST APIs"] },
  { category: "Database", tools: ["MongoDB"] },
  {
    category: "Tools & Version Control",
    tools: ["Git", "GitHub", "Vercel", "Docker", "CI/CD"],
  },
  {
    category: "Core Competencies",
    tools: [
      "UI/UX Development",
      "System Design",
      "Performance Optimization",
      "Cross-Functional Collaboration",
    ],
  },
];

export const experience = [
  {
    company: "Be Medic Academy",
    role: "Frontend Developer Intern",
    period: "August 2026 – November 2026",
    points: [
      <>
        Engineered modular full-stack applications using <b>React.js</b>,{" "}
        <b>Tailwind CSS</b> and <b>Node.js</b>, decoupling frontend components
        from backend REST APIs to accelerate feature deployment cycles by{" "}
        <b>40%</b>.
      </>,
      <>
        Optimized server interactions by integrating <b>Zustand</b> with
        database caching layers, eliminating redundant network calls and
        deep-tree re-renders.
      </>,
      <>
        Architected resilient <b>API integration & database management</b>{" "}
        using strict schema validation, ORM models and request deduplication,
        reducing client-server runtime crashes to near-zero.
      </>,
      <>
        Implemented <b>performance optimization & DevOps</b> workflows with
        Redis caching, server-side code-splitting and CI/CD pipelines to cut
        bundle sizes and server latency.
      </>,
    ],
    tags: ["React.js", "Node.js", "Zustand", "Redis", "CI/CD"],
  },
];

export const education = {
  degree: "B.Sc. (Hons) Mathematics",
  institute: "University of Delhi",
  year: "2026",
};
