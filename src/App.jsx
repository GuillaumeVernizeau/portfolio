import React from 'react';
import './index.css';
import { Github, Linkedin, Mail, ArrowUpRight, Building2, Cpu, Globe, Gamepad2, GraduationCap, Download } from 'lucide-react';

// Project images
import img1 from './assets/Untitled/1.png';
import TripPlaner1 from './assets/TripPlaner/Screenshot_from_2025-04-18_14-43-21.png';
import taxi1 from './assets/taxi/taxi.png';

// Experience data
const experiences = [
  {
    title: "AI R&D Engineer",
    company: "Cézam (Full-time)",
    period: "July 2025 — Present",
    current: true,
    intro: "Working on the research, experimentation and implementation of AI-driven document intelligence systems, with a focus on exploring new document types, improving information extraction processes, and optimizing existing AI pipelines for production use.",
    description: [
      "Designing and implementing RAG pipelines (hybrid search, embeddings, reranking, chunking strategies)",
      "Developing OCR and document-analysis pipelines for complex, multi-layout PDFs",
      "Benchmarking and evaluating LLMs and OCR models (accuracy, hallucinations, latency, resource usage)",
      "Optimizing inference on GPU environments (VRAM constraints, quantization, deployment trade-offs)"
    ]
  },
  {
    title: "Full Stack Developer",
    company: "Cézam (Apprenticeship)",
    period: "Sept 2023 — July 2025",
    description: "Full-stack + AI apprenticeship: built an internal web app to manage housing loan applications using React, Flask, and OCR technologies."
  },
  {
    title: "Web Developer",
    company: "HealthMov",
    period: "Apr 2023 — Sept 2023",
    description: "Front-end React development: improved UI for client portal and admin back-office; integrated APIs with backend systems."
  },
  {
    title: "Unity Developer",
    company: "Fractal Systems",
    period: "Sept 2021 — Dec 2021",
    description: "Unity-based mini-game development and prototyping in Dubai."
  }
];

// Education data
const education = [
  {
    degree: "MSc Computer Science",
    specialization: "Software Architecture",
    school: "Epitech",
    period: "2023 — 2025",
  },
  {
    degree: "BSc Computer Science",
    specialization: "Information Technology Expert",
    school: "Epitech",
    period: "2020 — 2023"
  }
];

// Skills data - now as simple arrays without levels
const skills = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  backend: ["Python", "Flask", "Node.js", "Go", "PostgreSQL"],
  ai: ["OpenCV", "OCR", "RAG", "LLMs", "Q-learning"],
  tools: ["Docker", "Git", "Unity", "C#", "Linux"]
};

// Projects data
const projects = [
  {
    title: "Untitled God Game",
    description: "AR/VR god game for Meta Quest 3. Create and modify procedurally generated worlds in augmented reality.",
    image: img1,
    link: "https://sidequestvr.com/app/41194/untitled-god-game",
    tags: ["Unity", "Meta Quest 3", "AI"],
    featured: true,
    icon: Gamepad2
  },
  {
    title: "Trip Planer",
    description: "Full-stack app for optimized routes between French cities.",
    image: TripPlaner1,
    link: "https://github.com/GuillaumeVernizeau/TripPlaner",
    tags: ["React", "Go", "Leaflet"],
    icon: Globe
  },
  {
    title: "Taxi AI",
    description: "Q-learning AI solving OpenAI Gymnasium's Taxi environment.",
    image: taxi1,
    link: "https://github.com/GuillaumeVernizeau/taxi",
    tags: ["Python", "Q-learning"],
    icon: Cpu
  }
];

function App() {
  return (
    <div className="bg-transparent text-zinc-400 min-h-screen relative overflow-x-hidden selection:bg-emerald-500/20 selection:text-emerald-300">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#" className="text-white font-bold tracking-tight text-sm hover:opacity-80 transition-opacity flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-zinc-950 rounded-full"></div>
            </div>
            guillaume.dev
          </a>

          <div className="flex items-center gap-6">
            <a href="#experience" className="text-xs font-medium hover:text-white transition-colors">Exp</a>
            <a href="#work" className="text-xs font-medium hover:text-white transition-colors">Work</a>
            <a href="#stack" className="text-xs font-medium hover:text-white transition-colors">Stack</a>
            <a href="mailto:guillaume.vernizeau@gmail.com" className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">

        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 mb-32 fade-in">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-emerald-400 tracking-wide">Working at Cézam</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              Guillaume Vernizeau<br />
              <span className="text-zinc-500">AI R&D Engineer</span>
            </h1>

            <div className="flex flex-wrap gap-4">
              <a href="#work" className="group flex items-center gap-2 bg-white text-zinc-950 px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-zinc-200 transition-colors">
                View Projects
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a href="/portfolio/cv_guillaume_vernizeau.pdf" download className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-zinc-800 hover:border-zinc-600 hover:text-white transition-colors bg-zinc-900/50">
                <Download size={14} />
                Download CV
              </a>
              <a href="https://github.com/GuillaumeVernizeau" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-zinc-800 hover:border-zinc-600 hover:text-white transition-colors bg-zinc-900/50">
                <Github size={14} />
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/guillaume-vernizeau/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-zinc-800 hover:border-zinc-600 hover:text-white transition-colors bg-zinc-900/50">
                <Linkedin size={14} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Terminal */}
          <div className="w-full lg:w-96 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/80 backdrop-blur shadow-2xl fade-in delay-200 font-mono">
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/50 border-b border-zinc-800">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
              </div>
              <div className="text-[10px] font-medium text-zinc-500">bash</div>
            </div>
            <div className="p-4 text-xs leading-relaxed text-zinc-400 min-h-[160px]">
              <div className="flex">
                <span className="text-emerald-400 mr-2">➜</span>
                <span className="text-blue-400 mr-2">~</span>
                <span>whoami</span>
              </div>
              <div className="mt-2 text-zinc-300">
                {"{"}<br />
                &nbsp;&nbsp;"name": "Guillaume Vernizeau",<br />
                &nbsp;&nbsp;"role": "AI R&D Engineer",<br />
                &nbsp;&nbsp;"location": "Bordeaux, France",<br />
                &nbsp;&nbsp;"status": "Working"<br />
                {"}"}<br />
              </div>
              <div className="flex mt-2">
                <span className="text-emerald-400 mr-2">➜</span>
                <span className="text-blue-400 mr-2">~</span>
                <span className="w-2 h-4 bg-zinc-500 animate-blink inline-block align-middle"></span>
              </div>
            </div>
          </div>
        </section>

        {/* Stack Section */}
        <section id="stack" className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32 border-y border-white/5 py-16 fade-in delay-300">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-zinc-900 border border-zinc-800">
                  {category === 'frontend' && <span className="text-zinc-400 text-sm">💻</span>}
                  {category === 'backend' && <span className="text-zinc-400 text-sm">⚙️</span>}
                  {category === 'ai' && <span className="text-zinc-400 text-sm">🤖</span>}
                  {category === 'tools' && <span className="text-zinc-400 text-sm">🛠️</span>}
                </div>
                <span className="text-xs font-semibold text-zinc-300 capitalize">{category === 'ai' ? 'AI / ML' : category}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50 text-[11px] text-zinc-300 font-medium hover:border-emerald-500/50 hover:text-emerald-400 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-32">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-xl font-semibold text-white tracking-tight">Experience</h2>
          </div>

          <div className="relative border-l border-zinc-800 ml-3 space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-8 group">
                <div className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border ${exp.current ? 'border-emerald-500/50 bg-emerald-500 ring-4 ring-emerald-500/10' : 'border-zinc-700 bg-zinc-900 group-hover:border-zinc-500'} transition-colors`}></div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                  <h3 className={`font-semibold ${exp.current ? 'text-base text-white' : 'text-sm text-zinc-200 group-hover:text-white'} transition-colors`}>{exp.title}</h3>
                  <div className="flex items-center gap-2">
                    {exp.current && <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Current</span>}
                    <span className="font-mono text-xs text-zinc-500">{exp.period}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Building2 size={14} className="text-zinc-500" />
                  <span className={`text-xs font-medium ${exp.current ? 'text-zinc-300' : 'text-zinc-400'}`}>{exp.company}</span>
                </div>

                {exp.intro && (
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl mb-2">{exp.intro}</p>
                )}
                {Array.isArray(exp.description) ? (
                  <ul className="text-xs text-zinc-400 leading-relaxed max-w-2xl space-y-1">
                    {exp.description.map((point, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="text-emerald-500">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="mb-32">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-xl font-semibold text-white tracking-tight">Education</h2>
          </div>

          <div className="relative border-l border-zinc-800 ml-3 space-y-12">
            {education.map((edu, i) => (
              <div key={i} className="relative pl-8 group">
                <div className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border ${edu.current ? 'border-emerald-500/50 bg-emerald-500 ring-4 ring-emerald-500/10' : 'border-zinc-700 bg-zinc-900 group-hover:border-zinc-500'} transition-colors`}></div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                  <h3 className={`font-semibold ${edu.current ? 'text-base text-white' : 'text-sm text-zinc-200 group-hover:text-white'} transition-colors`}>{edu.degree}</h3>
                  <div className="flex items-center gap-2">
                    {edu.current && <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Current</span>}
                    <span className="font-mono text-xs text-zinc-500">{edu.period}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <GraduationCap size={14} className="text-zinc-500" />
                  <span className={`text-xs font-medium ${edu.current ? 'text-zinc-300' : 'text-zinc-400'}`}>{edu.school}</span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">{edu.specialization}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="work" className="mb-32">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-xl font-semibold text-white tracking-tight">Selected Work</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <a
                key={i}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative rounded-xl bg-zinc-900/40 border border-white/5 overflow-hidden hover:border-white/10 transition-colors ${project.featured ? 'md:col-span-2' : ''}`}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-950/80 z-10"></div>

                <div className={`${project.featured ? 'h-64 md:h-80' : 'h-48 md:h-64'} bg-zinc-800/30 flex items-center justify-center relative overflow-hidden`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  />
                </div>

                <div className={`relative z-20 p-6 ${project.featured ? 'flex flex-col md:flex-row md:items-end md:justify-between gap-4' : ''}`}>
                  <div>
                    <h3 className={`${project.featured ? 'text-lg' : 'text-base'} font-semibold text-white mb-1`}>{project.title}</h3>
                    <p className={`text-xs text-zinc-400 ${project.featured ? 'max-w-sm' : ''}`}>{project.description}</p>
                  </div>
                  <div className={`flex items-center gap-4 ${project.featured ? '' : 'mt-4'}`}>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="px-2.5 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50 text-[10px] text-zinc-300 font-medium">{tag}</span>
                      ))}
                    </div>
                    <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                      <ArrowUpRight size={16} className="text-white" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-zinc-950 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[10px] text-zinc-600 font-medium">
            © 2024 GUILLAUME VERNIZEAU
          </span>

          <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-medium uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-500/20 border border-emerald-500/50"></span>
            All Systems Operational
          </div>
        </div>
      </footer>
    </div >
  );
}

export default App;