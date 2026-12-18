import { useEffect, useState } from "react";
import { profile, projects, skills, experience, education } from "./data.jsx";
import CodingScene from "./CodingScene.jsx";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

/* Fades sections in as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function SectionLabel({ index, children }) {
  return (
    <div className="flex items-center gap-3 mb-14 text-orange-500">
      <span className="text-xl animate-spin-slow">✱</span>
      <span className="font-mono text-[11px] text-white/30">{index}</span>
      <h2 className="text-[11px] uppercase tracking-[0.5em] font-black text-white/60">
        {children}
      </h2>
      <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] px-4 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
      <nav className="max-w-5xl mx-auto flex items-center justify-between bg-[#111111]/80 backdrop-blur-md border border-white/10 pl-5 pr-2 py-2 rounded-2xl shadow-2xl">
        <a href="#home" className="font-[1000] italic tracking-tighter text-white text-lg">
          DA<span className="text-orange-500">.</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <a href={`mailto:${profile.email}`} className="hidden md:inline-flex px-4 py-2 rounded-xl bg-orange-500 text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-orange-400 transition-colors">
          Hire Me
        </a>

        <button onClick={() => setOpen((o) => !o)} className="md:hidden px-3 py-2 text-white text-xl" aria-label="Toggle menu">
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="md:hidden max-w-5xl mx-auto mt-2 bg-[#111111]/95 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-3 rounded-lg text-xs uppercase tracking-[0.2em] font-bold text-gray-300 hover:bg-white/5 hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <main id="home" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[25vw] h-[25vw] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 text-center pt-24">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-10 rounded-full border border-white/10 bg-white/[0.03] text-[10px] uppercase tracking-[0.3em] font-bold text-gray-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          Open to opportunities
        </div>

        <h1 className="flex flex-col text-[13vw] md:text-[8vw] font-[1000] leading-[0.85] tracking-tighter uppercase italic">
          <span className="text-white">Turning</span>
          <span className="text-white">Ideas Into</span>
          <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.35)" }}>
            Reality
          </span>
        </h1>

        <p className="mt-10 max-w-xl mx-auto text-gray-400 text-base md:text-lg leading-relaxed">
          I'm <span className="text-white font-bold">{profile.name}</span>, a{" "}
          <span className="text-orange-500 font-bold">{profile.role}</span> building fast, scalable web apps with
          React, Node.js & MongoDB.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#projects" className="group px-7 py-4 rounded-full bg-white text-black text-[11px] uppercase tracking-[0.25em] font-black hover:bg-orange-500 transition-colors">
            View My Work <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a href="#contact" className="px-7 py-4 rounded-full border border-white/15 text-white text-[11px] uppercase tracking-[0.25em] font-black hover:border-orange-500 hover:text-orange-500 transition-colors">
            Get In Touch
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            [`${projects.length}+`, "Live Projects"],
            ["40%", "Faster Deploys"],
            ["1", "Internship"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-3xl md:text-4xl font-[1000] italic text-white tracking-tighter">{n}</div>
              <div className="mt-1 text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function Squad() {
  return (
    <section className="reveal max-w-5xl mx-auto px-6 py-10">
      <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-4 md:p-8 overflow-hidden">
        <CodingScene />
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.4em] text-gray-500 mt-2">
          Code. Coffee. Repeat.
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="reveal max-w-7xl mx-auto px-6 py-28">
      <SectionLabel index="01">About Me</SectionLabel>
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <h2 className="text-[8vw] md:text-[4vw] font-black uppercase text-gray-300 leading-[1.05] tracking-tighter italic">
          Hi! I'm <span className="text-orange-500">Dhruv</span>, <br />I build scalable digital solutions that{" "}
          <span className="text-white">just work.</span>
        </h2>

        <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
          <p>
            I'm a result-driven <span className="text-white font-bold">full-stack developer</span> who loves
            decoupling clean, responsive UI layers built with <span className="text-white font-bold">React.js</span>{" "}
            and <span className="text-white font-bold">Tailwind CSS</span> from robust{" "}
            <span className="text-white font-bold">Node.js APIs</span> and well-designed database schemas.
          </p>
          <p>
            I care about <span className="text-white font-bold">performance, CI/CD and testing</span>: shipping
            features fast without shipping regressions. My{" "}
            <span className="text-white font-bold">Mathematics Honours</span> background gives me a logic-first
            approach to every engineering problem.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <div className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold mb-2">Education</div>
              <div className="text-white font-bold">{education.degree}</div>
              <div className="text-sm text-gray-500">
                {education.institute} · {education.year}
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <div className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold mb-2">Focus</div>
              <div className="text-white font-bold">Full-Stack Web</div>
              <div className="text-sm text-gray-500">React · Node.js · MongoDB</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="reveal max-w-7xl mx-auto px-6 py-28">
      <SectionLabel index="02">Experience</SectionLabel>
      <div className="relative border-l border-white/10 ml-2 space-y-12">
        {experience.map((job) => (
          <div key={job.company} className="relative pl-8 md:pl-12">
            <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.7)]" />
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-6">
              <div>
                <h3 className="text-3xl md:text-5xl font-[1000] uppercase italic tracking-tighter text-white">
                  {job.company}
                </h3>
                <p className="mt-1 text-orange-500 font-bold tracking-wide">{job.role}</p>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-gray-500">{job.period}</span>
            </div>
            <ul className="space-y-3 max-w-3xl">
              {job.points.map((p, i) => (
                <li key={i} className="flex gap-3 text-gray-400 leading-relaxed [&_b]:text-white [&_b]:font-bold">
                  <span className="text-orange-500 mt-1.5 text-xs">▹</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-6">
              {job.tags.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest font-bold text-gray-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="reveal max-w-7xl mx-auto px-6 py-28">
      <SectionLabel index="03">My Tech Stack</SectionLabel>
      <div className="space-y-10">
        {skills.map((item) => (
          <div key={item.category} className="grid md:grid-cols-12 gap-6 items-center border-t border-white/5 pt-10 group">
            <h3 className="md:col-span-4 text-[7vw] md:text-[2.6vw] font-[1000] uppercase italic tracking-tighter leading-none text-white/20 group-hover:text-white group-hover:translate-x-2 transition-all duration-500">
              {item.category}
            </h3>
            <div className="md:col-span-8 flex flex-wrap gap-3">
              {item.tools.map((tool) => (
                <div key={tool} className="px-5 py-3 bg-white/[0.03] border border-white/10 rounded-2xl flex items-center gap-3 hover:border-orange-500/50 hover:bg-white/[0.05] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(249,115,22,0.12)] transition-all duration-300 group/tool">
                  <span className="w-5 h-5 rounded-md bg-white/5 flex items-center justify-center text-[10px] text-orange-500 font-bold group-hover/tool:bg-orange-500/20">
                    #
                  </span>
                  <span className="text-gray-300 text-sm md:text-base font-bold tracking-tight group-hover/tool:text-white">
                    {tool}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
    );
  }
  // Fallback artwork when no screenshot is available.
  return (
    <div className={`w-full h-full bg-gradient-to-br ${project.accent} flex items-center justify-center relative`}>
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <span className="relative text-5xl md:text-7xl font-[1000] italic uppercase tracking-tighter text-white/80">
        {project.title}
      </span>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="reveal max-w-7xl mx-auto px-6 py-28">
      <SectionLabel index="04">Selected Work</SectionLabel>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <h2 className="text-[14vw] md:text-[8vw] font-[1000] uppercase tracking-tighter italic leading-none text-white">
          Projects
        </h2>
        <p className="max-w-sm text-gray-500 leading-relaxed">
          Every project below is live. Click any card to try it out in your browser.
        </p>
      </div>

      <div className="space-y-10">
        {projects.map((project, index) => (
          <article key={project.title} className="group relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-[#111111] rounded-[2rem] border border-white/5 p-6 md:p-10 overflow-hidden transition-all duration-500 hover:border-orange-500/30">
            <div className={`pointer-events-none absolute -top-24 ${index % 2 ? "-left-24" : "-right-24"} w-72 h-72 rounded-full bg-gradient-to-br ${project.accent} blur-3xl opacity-40 group-hover:opacity-80 transition-opacity duration-700`} />

            <a href={project.link} target="_blank" rel="noreferrer" className={`relative block rounded-2xl overflow-hidden border border-white/10 aspect-video ${index % 2 ? "lg:order-2" : ""}`}>
              {/* Browser chrome */}
              <div className="absolute top-0 inset-x-0 z-10 h-7 bg-black/70 backdrop-blur flex items-center gap-1.5 px-3">
                <span className="h-2 w-2 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 rounded-full bg-yellow-500/80" />
                <span className="h-2 w-2 rounded-full bg-green-500/80" />
                <span className="ml-3 truncate font-mono text-[10px] text-gray-400">
                  {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </span>
              </div>
              <div className="absolute inset-0 pt-7">
                <ProjectPreview project={project} />
              </div>
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="px-7 py-3 bg-white text-black font-black uppercase text-[11px] tracking-[0.3em] rounded-full">
                  Visit Live Site ↗
                </span>
              </div>
            </a>

            <div className="relative space-y-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-orange-500">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500">{project.category}</span>
              </div>
              <h3 className="text-4xl md:text-6xl font-[1000] text-white italic uppercase tracking-tighter leading-none">
                {project.title}
              </h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">{project.description}</p>
              <ul className="space-y-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-gray-400">
                    <span className="text-orange-500">▹</span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest font-bold text-gray-400 group-hover:text-white group-hover:border-white/20 transition-all">
                    {tag}
                  </span>
                ))}
              </div>
              <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 pt-3 text-white font-black uppercase text-xs tracking-[0.3em] hover:text-orange-500 transition-colors">
                Live Demo <span className="text-lg">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const socials = [
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
    ["Email", `mailto:${profile.email}`],
  ];
  return (
    <footer id="contact" className="reveal max-w-7xl mx-auto px-6 pt-28 pb-12">
      <SectionLabel index="05">Contact</SectionLabel>
      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-4">
          <p className="text-gray-400 font-mono text-[10px] tracking-[0.3em] uppercase">Ready to start a project?</p>
          <a href={`mailto:${profile.email}`} className="block text-[12vw] md:text-[5vw] font-[1000] text-gray-200 uppercase italic tracking-tighter leading-none hover:text-orange-500 transition-colors duration-500">
            Let's <br /> Connect.
          </a>
          <p className="text-gray-400 text-lg font-light">{profile.email}</p>
        </div>

        <div className="flex flex-col justify-end gap-6 md:items-end">
          {socials.map(([label, href], i) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-4 text-2xl md:text-4xl font-black uppercase italic tracking-tighter text-gray-200 hover:text-white transition-all">
              <span className="text-orange-500 text-sm not-italic font-mono">{String(i + 1).padStart(2, "0")}</span>
              {label}
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-gray-400">
        <p>© 2026 Dhruv Arya. All rights reserved.</p>
        <a href="#home" className="hover:text-white transition-colors">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white overflow-x-hidden selection:bg-orange-500 selection:text-black">
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="relative z-10">
        <Header />
        <Hero />
        <Squad />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}
