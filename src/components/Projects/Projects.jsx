import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const accentColors = [
  { border: 'border-l-indigo-500', badge: 'bg-indigo-500/10 text-indigo-400', badgeLight: 'bg-indigo-100 text-indigo-600' },
  { border: 'border-l-emerald-500', badge: 'bg-emerald-500/10 text-emerald-400', badgeLight: 'bg-emerald-100 text-emerald-600' },
  { border: 'border-l-purple-500', badge: 'bg-purple-500/10 text-purple-400', badgeLight: 'bg-purple-100 text-purple-600' },
  { border: 'border-l-cyan-500', badge: 'bg-cyan-500/10 text-cyan-400', badgeLight: 'bg-cyan-100 text-cyan-600' }
];

const ProjectCard = ({ project, darkMode, data, index }) => {
  const accent = accentColors[index % accentColors.length];

  return (
    <article className={`group relative rounded-2xl overflow-hidden border-l-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${accent.border} ${darkMode ? 'bg-[#12121e] border-y border-r border-gray-800/60 hover:shadow-black/30' : 'bg-white border-y border-r border-gray-200 hover:shadow-gray-200/80'}`}>
      <div className="p-6 md:p-7">
        {/* Top: number + role */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <span className={`text-5xl font-black leading-none ${darkMode ? 'text-white/5' : 'text-gray-100'}`}>
              {String(project.id).padStart(2, '0')}
            </span>
          </div>
          <span className={`inline-block px-3 py-1 rounded-lg text-xs font-semibold ${darkMode ? accent.badge : accent.badgeLight}`}>
            {project.role}
          </span>
        </div>

        {/* Title */}
        <h3 className={`text-xl font-bold mb-3 group-hover:text-indigo-500 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {project.title}
        </h3>

        {/* Description */}
        <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {project.description}
        </p>

        {/* Highlight */}
        {project.highlight && (
          <div className={`inline-flex items-center gap-1.5 text-xs font-mono mb-5 px-3 py-1.5 rounded-lg ${darkMode ? 'bg-indigo-500/8 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            {project.highlight}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag, idx) => (
            <span key={idx} className={`px-2.5 py-1 text-xs font-medium rounded-md ${darkMode ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>
              {tag}
            </span>
          ))}
        </div>

        {/* Action links */}
        <div className="flex items-center gap-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${darkMode ? 'text-gray-500 hover:text-indigo-400' : 'text-gray-400 hover:text-indigo-600'}`}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              {data.projects.viewCode}
            </a>
          )}
          {project.live && project.live !== '#' && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${darkMode ? 'text-gray-500 hover:text-indigo-400' : 'text-gray-400 hover:text-indigo-600'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              {data.projects.viewLive}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { darkMode } = useTheme();
  const { data } = useLanguage();

  return (
    <section
      id="projects"
      className={`relative py-24 md:py-32 overflow-hidden ${darkMode ? 'bg-[#0e0e1a]' : 'bg-[#f5f5f7]'}`}
    >
      {/* Background accent */}
      <div className={`absolute top-20 right-0 w-72 h-72 rounded-full blur-[120px] ${darkMode ? 'bg-indigo-700/8' : 'bg-indigo-300/12'}`} />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-14">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-widest mb-4 ${darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
            {data.projects.title}
          </div>
          <h2 className={`text-3xl md:text-5xl font-black mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {data.projects.subtitle}
          </h2>
        </div>

        {/* Projects Grid — 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.projects.list.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              darkMode={darkMode}
              data={data}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
