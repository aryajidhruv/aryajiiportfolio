import React from 'react';
import PasteAppImg from "./assets/PasteAppImg.png";
import XuzuImg from "./assets/XuzuImg.png";
import CallIQImg from "./assets/CallIQImg.png";

function App() {

  const projects = [
    {
      title: "CallIQ",
      description: "An AI-powered outbound calling platform for Indian businesses — lets an AI voice agent call contacts, hold real conversations, and deliver instant results with transcripts and sentiment analysis.",
      tags: ["React", "Node.js", "MongoDB", "Vapi AI"],
      link: "https://aibuisness-murex.vercel.app/",
      image: CallIQImg
    },
   
    {
      title: "Xuzu",
      description: "My college website, built to give students a clean and easy way to access campus information, resources, and updates in one place.",
      tags: ["React", "Tailwind", "Responsive Design"],
      link: "https://www.xuzu.in/",
      image: XuzuImg
    },

    {
      title: "PasteApp",
      description: "A specialized tool for managing and sharing code snippets efficiently. Built to bridge the gap between quick pasting and permanent storage with a clean, distraction-free UI.",
      tags: ["React", "Redux", "Tailwind", "Local Storage"],
      link: "https://paste-app-iota-nine.vercel.app/",
      image: PasteAppImg
    },
    
  ];

  const stack = [
    {
      category: "Frontend",
      tools: ["HTML", "CSS", "JavaScript", "React.js","Tailwindcss"]
    },
    {
      category: "Backend",
      tools: ["Node.js", "Express.js"]
    },
    {
      category: "Database",
      tools: ["MongoDB"]
    },
    {
      category: "Version Control",
      tools: ["Git", "GitHub"]
    },
    {
      category: "Tools",
      tools: ["VS Code"]
    }
  ];
  return (
    
    <div className='min-h-screen min-w-screen bg-[#0a0a0a]'>

      {/* header sectiion */}
      <header className="fixed top-0 left-0 w-full z-[100] px-6 py-8">
      <div className="max-w-3xl mx-auto">
        <nav className="flex items-center justify-between bg-[#111111]/80 backdrop-blur-md border border-white/10 px-3 py-3 rounded-2xl shadow-2xl">
          
        <a href="#home" className='text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-white transition-colors'>
              Home
            </a>
            <a href="#about" className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-white transition-colors">
              About Me
            </a>
            <a href="#projects" className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-white transition-colors">
              Projects
            </a>
            {/* Updated href to #contact to match footer ID */}
            <a href="#contact" className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-white transition-colors">
              Get IN Touch
            </a>
        </nav>
      </div>
    </header>


    {/* 2. HERO SECTION WITH RADIAL GLOW - Added id="home" */}
    <main id="home" className="relative h-screen w-full flex items-center justify-center">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20vw] h-[20vw] bg-purple-600/10 rounded-full blur-[80px] pointer-events-none z-0"></div>

        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '60px 60px' }}>
        </div>

        <div className="relative z-10 text-center">
          <h1 className="flex flex-col text-[13vw] md:text-[9vw] font-[1000] leading-[0.85] tracking-tighter uppercase italic">
            <span className="text-white">Turning</span>
            <div className="flex items-center justify-center">
               <span className="text-white">Ideas</span>
            </div>
            <span className="text-white">Into</span>
            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>Reality</span>
          </h1>
          
          <div className="mt-10 flex flex-col items-center">
            <div className="h-[1px] w-12 bg-orange-500 mb-4"></div>
            <p className="text-gray-500 font-mono text-[10px] tracking-[0.5em] uppercase">
              Creative Developer / 2026
            </p>
          </div>
        </div>
      </main>

      {/* 3. ABOUT SECTION - Added id="about" */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-start">
        
        <div className="max-w-xl">
          <h2 className="text-[6vw] md:text-[4.5vw] font-black uppercase text-gray-300 leading-[1.1] tracking-tighter italic">
            HI! I'M <span className="text-orange-500">DHRUV</span>, <br />
            I BUILD SCALABLE DIGITAL SOLUTIONS THAT JUST WORK.
          </h2>
        </div>

        <div className="space-y-8 py-20">
        <div className="space-y-8">
        <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed italic">
    I am a motivated <span className="text-white font-bold italic">Web Developer</span> specializing in building responsive, visually appealing, and user-friendly digital experiences.
      </p>
        </div>
          
        <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed italic">
             build at the intersection of <span className="text-white font-bold italic">logic and design</span>—leveraging my Math background to create high-performance, pixel-perfect web experiences with <span className="text-white font-bold italic">React</span>.
      </p>
        </div>
      </section>

      <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '60px 60px' }}>
      </div>

      {/* tech stack */}
      <section className="max-w-7xl mx-auto px-6 py-32 bg-[#0a0a0a]">
  <div className="flex items-center gap-3 mb-20 text-orange-500">
    <span className="text-2xl animate-spin-slow">✱</span>
    <h2 className="text-[11px] uppercase tracking-[0.5em] font-black text-white/50">My Tech Stack</h2>
  </div>

  <div className="space-y-16">
    {stack.map((item, index) => (
      <div 
        key={index} 
        className="grid md:grid-cols-12 gap-8 items-center border-t border-white/5 pt-16 group"
      >
        <div className="md:col-span-4">
          <h3 className="text-[7vw] md:text-[3.5vw] font-[1000] uppercase italic tracking-tighter text-white/20 group-hover:text-white group-hover:translate-x-2 transition-all duration-500 cursor-default">
            {item.category}
          </h3>
        </div>

        <div className="md:col-span-8 flex flex-wrap gap-4">
          {item.tools.map((tool, toolIndex) => (
            <div 
              key={toolIndex} 
              className="px-8 py-4 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-4 hover:border-orange-500/50 hover:bg-white/[0.05] hover:shadow-[0_0_30px_rgba(249,115,22,0.1)] transition-all duration-300 group/tool"
            >
              <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center group-hover/tool:bg-orange-500/20 transition-colors">
                <span className="text-[10px] text-orange-500 font-bold">#</span>
              </div>
              
              <span className="text-gray-400 text-sm md:text-base font-bold tracking-tight group-hover/tool:text-white transition-colors">
                {tool}
              </span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>

  <style dangerouslySetInnerHTML={{ __html: `
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .animate-spin-slow {
      animation: spin-slow 8s linear infinite;
    }
  `}} />
</section>

{/* projects - Added id="projects" */}
<section id="projects" className="max-w-7xl mx-auto px-6 py-32 bg-[#0a0a0a]">
      <div className="flex justify-center mb-24">
        <h2 className="text-[12vw] md:text-[8vw] font-[1000] uppercase tracking-tighter italic leading-none text-white">
          Projects
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <div key={index} className="group relative bg-[#111111] rounded-[2rem] border border-white/5 overflow-hidden transition-all duration-500 hover:border-orange-500/30">
            <div className="p-8 md:p-12 space-y-6">
              <div className="flex justify-between items-start">
                <h3 className="text-4xl md:text-5xl font-black text-gray-100 italic uppercase tracking-tighter">
                  {project.title}
                </h3>
                <span className="text-gray-200 font-black italic text-4xl opacity-20">{project.year}</span>
              </div>

              <p className="text-gray-400 text-lg font-light leading-relaxed max-w-md">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4">
                {project.tags.map((tag, i) => (
                  <span key={i} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest font-bold text-gray-400 group-hover:text-white group-hover:border-white/20 transition-all">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-12 relative rounded-xl overflow-hidden border border-white/10 aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                />
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                >
                  <span className="px-8 py-3 bg-white text-black font-black uppercase text-xs tracking-[0.3em] rounded-full">
                    Visit Live Site ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Narrative Section - Removed duplicate id="about" */}
    <section className="max-w-7xl mx-auto px-6 py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30vw] h-[30vw] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 grid md:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <h2 className="text-[6vw] md:text-[4.5vw] text-gray-100 font-[1000] uppercase leading-[1.1] tracking-tighter italic">
            I BUILD TOOLS THAT <br />
            <span className="text-orange-500">SIMPLIFY</span> HOW <br />
            PEOPLE CREATE.
          </h2>
          <div className="h-[1px] w-24 bg-orange-500/50"></div>
        </div>

        <div className="space-y-10">
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed italic">
            I’m a <span className="text-white font-bold italic">Frontend Developer</span> passionate about bridging the gap between complex logic and clean, intuitive user interfaces.
          </p>
          
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed italic">
  Through projects like <span className="text-cyan-400 font-bold italic">CallIQ</span>, I’ve explored building AI-powered platforms that combine real-time data with intuitive dashboards. My work on <span className="text-orange-500 font-bold italic">PasteApp</span> reflects my focus on utility—creating distraction-free tools that help developers manage their most important code snippets effortlessly.
</p>
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed italic">
            Currently, I'm leveraging my <span className="text-white font-bold italic">Mathematics Honors</span> background to solve engineering problems with a logic-first approach, ensuring every project I build is as scalable as it is visually striking.
          </p>
          <div className="pt-6">
            {/* Updated href to #projects to match the section ID */}
            <a href="#projects" className="group inline-flex items-center gap-4 text-white font-black uppercase text-xs tracking-[0.3em] hover:text-orange-500 transition-colors">
              SEE MY WORK IN ACTION
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>

{/* footer - Added id="contact" */}
<footer id="contact" className="max-w-7xl mx-auto px-6 py-32 bg-[#0a0a0a]">
      <div className="flex items-center gap-3 mb-20 text-orange-500">
        <span className="text-2xl animate-pulse">✱</span>
        <h2 className="text-[11px] uppercase tracking-[0.5em] font-black text-white">Contact</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-4">
          <p className="text-gray-50 font-mono text-[10px] tracking-[0.3em] uppercase">Ready to start a project?</p>
          <a 
            href="mailto:aryajiidhruv@gmail.com" 
            className="block text-[8vw] md:text-[5vw] font-[1000] text-gray-300 uppercase italic tracking-tighter leading-none hover:text-orange-500 transition-all duration-500 break-words"
          >
            LET'S <br /> CONNECT.
          </a>
          <p className="text-gray-50 text-lg mt-4 font-light italic">
            aryajiidhruv@gmail.com
          </p>
        </div>

        <div className="flex flex-col justify-end gap-6 md:items-end">
          <a 
            href="https://linkedin.com/in/dhruv-arya-39a3762b1" 
            target="_blank" 
            rel="noreferrer"
            className="group flex items-center gap-4 text-2xl md:text-4xl font-black uppercase italic tracking-tighter text-gray-200 hover:text-white transition-all"
          >
            <span className="text-orange-500 text-sm not-italic font-mono group-hover:translate-x-[-10px] transition-transform">01</span>
            LINKEDIN
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
          </a>

          <a 
            href="https://github.com/aryajidhruv" 
            target="_blank" 
            rel="noreferrer"
            className="group flex items-center gap-4 text-2xl md:text-4xl font-black uppercase italic tracking-tighter text-gray-200 hover:text-white transition-all"
          >
            <span className="text-orange-500 text-sm not-italic font-mono group-hover:translate-x-[-10px] transition-transform">02</span>
            GITHUB
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
          </a>
        </div>
      </div>

      <div className="mt-40 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-200 text-[10px] uppercase tracking-widest font-bold">
          © 2026 DHRUV ARYA — ALL RIGHTS RESERVED
        </p>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-200">
          <a href="#home" className="hover:text-white cursor-pointer transition-colors">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
    </div>
  );
}

export default App;