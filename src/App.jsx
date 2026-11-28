import React, { useEffect, useState } from 'react';
import './index.css';
import { Github, Linkedin, ArrowUpRight, Building2, GraduationCap, Download } from 'lucide-react';
import { content, LANGUAGES } from './content';

const LANG_STORAGE_KEY = 'portfolio-lang';

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    // storage unavailable (private mode, blocked cookies...)
  }
  const browser = (typeof navigator !== 'undefined' && navigator.language) || 'en';
  return browser.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  const { ui, experiences, education, skills, projects } = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLanguage = () => setLang((l) => (l === 'en' ? 'fr' : 'en'));

  const whoami = {
    name: "Guillaume Vernizeau",
    role: ui.terminal.role,
    company: "Keria",
    location: "Bordeaux, France",
    relocation: ui.terminal.relocation,
    languages: ui.terminal.languages
  };
  const whoamiEntries = Object.entries(whoami);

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

          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#experience" className="hidden sm:inline text-xs font-medium hover:text-white transition-colors">{ui.nav.exp}</a>
            <a href="#work" className="hidden sm:inline text-xs font-medium hover:text-white transition-colors">{ui.nav.work}</a>
            <a href="#stack" className="hidden sm:inline text-xs font-medium hover:text-white transition-colors">{ui.nav.stack}</a>
            <a href="mailto:guillaume.vernizeau@gmail.com" className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors">{ui.nav.contact}</a>
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={ui.switchLanguage}
              title={ui.switchLanguage}
              className="flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 p-0.5 text-[10px] font-semibold hover:border-zinc-600 transition-colors cursor-pointer"
            >
              {LANGUAGES.map((code) => (
                <span
                  key={code}
                  className={`px-2 py-0.5 rounded-full uppercase transition-colors ${lang === code ? 'bg-white text-zinc-950' : 'text-zinc-500'}`}
                >
                  {code}
                </span>
              ))}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">

        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12 lg:gap-8 mb-32 fade-in">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-emerald-400 tracking-wide">{ui.badge}</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              Guillaume Vernizeau<br />
              <span className="text-zinc-500">{ui.role}<span className="sm:whitespace-nowrap">
                {/* keep "Full-Stack" from breaking on its hyphen on small screens */}
                {ui.roleNowrap.split(' ').map((word, i) => (
                  <React.Fragment key={i}>{i > 0 && ' '}<span className="whitespace-nowrap">{word}</span></React.Fragment>
                ))}
              </span></span>
            </h1>

            <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-xl mb-8">
              {ui.tagline}
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#work" className="group flex items-center gap-2 bg-white text-zinc-950 px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-zinc-200 transition-colors">
                {ui.viewProjects}
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a href={ui.cvFile} download={ui.cvDownloadName} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border border-zinc-800 hover:border-zinc-600 hover:text-white transition-colors bg-zinc-900/50">
                <Download size={14} />
                {ui.downloadCv}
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
          <div className="w-full lg:w-80 lg:shrink-0 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/80 backdrop-blur shadow-2xl fade-in delay-200 font-mono">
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
                {whoamiEntries.map(([key, value], i) => (
                  <React.Fragment key={key}>
                    &nbsp;&nbsp;"{key}": {JSON.stringify(value).replace(/","/g, '", "')}{i < whoamiEntries.length - 1 ? ',' : ''}<br />
                  </React.Fragment>
                ))}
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
        <section id="stack" className="mb-32 fade-in delay-300">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-xl font-semibold text-white tracking-tight">{ui.skills}</h2>
          </div>

          <dl className="rounded-xl border border-white/5 bg-zinc-900/40 divide-y divide-white/5">
            {skills.map((group) => (
              <div key={group.label} className="group grid grid-cols-1 md:grid-cols-[13rem_1fr] gap-3 md:gap-6 px-5 md:px-6 py-4">
                <dt className="flex items-center gap-2.5 md:self-start md:pt-0.5">
                  <group.icon
                    size={15}
                    strokeWidth={1.75}
                    className={`shrink-0 transition-colors ${group.core ? 'text-emerald-400' : 'text-zinc-500 group-hover:text-zinc-300'}`}
                  />
                  <span className={`text-xs font-semibold ${group.core ? 'text-white' : 'text-zinc-300'}`}>{group.label}</span>
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2 py-0.5 rounded-md border text-[11px] font-medium transition-colors cursor-default ${group.core
                        ? 'bg-emerald-500/5 border-emerald-500/15 text-zinc-200 hover:border-emerald-500/40'
                        : 'bg-zinc-800/40 border-zinc-700/40 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600'}`}
                    >
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-32">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-xl font-semibold text-white tracking-tight">{ui.experience}</h2>
          </div>

          <div className="relative border-l border-zinc-800 ml-3 space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-8 group">
                <div className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border ${exp.current ? 'border-emerald-500/50 bg-emerald-500 ring-4 ring-emerald-500/10' : 'border-zinc-700 bg-zinc-900 group-hover:border-zinc-500'} transition-colors`}></div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                  <h3 className={`font-semibold ${exp.current ? 'text-base text-white' : 'text-sm text-zinc-200 group-hover:text-white'} transition-colors`}>{exp.title}</h3>
                  <div className="flex items-center gap-2">
                    {exp.current && <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{ui.current}</span>}
                    <span className="font-mono text-xs text-zinc-500">{exp.period}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Building2 size={14} className="text-zinc-500" />
                  <span className={`text-xs font-medium ${exp.current ? 'text-zinc-300' : 'text-zinc-400'}`}>{exp.company}</span>
                  {[exp.contract, exp.location].filter(Boolean).map((meta) => (
                    <span key={meta} className="text-xs text-zinc-600">· {meta}</span>
                  ))}
                </div>

                <ul className="text-xs text-zinc-400 leading-relaxed max-w-2xl space-y-1">
                  {exp.description.map((point, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="text-emerald-500">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="mb-32">
          <div className="flex items-end justify-between mb-10">
            <h2 className="text-xl font-semibold text-white tracking-tight">{ui.education}</h2>
          </div>

          <div className="relative border-l border-zinc-800 ml-3 space-y-12">
            {education.map((edu, i) => (
              <div key={i} className="relative pl-8 group">
                <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-zinc-700 bg-zinc-900 group-hover:border-zinc-500 transition-colors"></div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                  <h3 className="font-semibold text-sm text-zinc-200 group-hover:text-white transition-colors">{edu.degree}</h3>
                  <span className="font-mono text-xs text-zinc-500">{edu.period}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <GraduationCap size={14} className="text-zinc-500" />
                  <span className="text-xs font-medium text-zinc-400">{edu.school}</span>
                  {edu.location && <span className="text-xs text-zinc-600">· {edu.location}</span>}
                </div>

                {edu.specialization && (
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">{edu.specialization}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="work" className="mb-32">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-xl font-semibold text-white tracking-tight">{ui.work}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative rounded-xl bg-zinc-900/40 border border-white/5 overflow-hidden hover:border-white/10 transition-colors ${project.featured ? 'md:col-span-2' : ''}`}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-950/80 z-10"></div>

                <div className={`${project.featured ? 'h-64 md:h-80' : 'h-48 md:h-64'} bg-zinc-800/30 flex items-center justify-center relative overflow-hidden`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.15),transparent_60%)]">
                      <project.icon size={72} strokeWidth={1} className="text-emerald-400/60 group-hover:text-emerald-300/80 group-hover:scale-105 transition-all duration-500" />
                    </div>
                  )}
                </div>

                <div className={`relative z-20 p-6 ${project.featured ? 'flex flex-col md:flex-row md:items-end md:justify-between gap-4' : ''}`}>
                  <div>
                    <h3 className={`${project.featured ? 'text-lg' : 'text-base'} font-semibold text-white mb-1`}>{project.title}</h3>
                    <p className={`text-xs text-zinc-400 ${project.featured ? 'max-w-md' : ''}`}>{project.description}</p>
                  </div>
                  <div className={`flex items-center gap-4 ${project.featured ? '' : 'mt-4'}`}>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50 text-[10px] text-zinc-300 font-medium">{tag}</span>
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
            © {new Date().getFullYear()} GUILLAUME VERNIZEAU
          </span>

          <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-medium uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-500/20 border border-emerald-500/50"></span>
            {ui.status}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
