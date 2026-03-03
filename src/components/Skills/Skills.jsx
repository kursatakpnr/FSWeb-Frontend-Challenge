import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const categoryColors = {
  frontend: { dark: 'from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-400', light: 'from-blue-50 to-blue-100/50 border-blue-200 text-blue-600', tag: { dark: 'bg-blue-500/10 text-blue-300 border-blue-500/20', light: 'bg-blue-100 text-blue-700 border-blue-200' } },
  backend: { dark: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/30 text-emerald-400', light: 'from-emerald-50 to-emerald-100/50 border-emerald-200 text-emerald-600', tag: { dark: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20', light: 'bg-emerald-100 text-emerald-700 border-emerald-200' } },
  database: { dark: 'from-amber-500/20 to-amber-600/5 border-amber-500/30 text-amber-400', light: 'from-amber-50 to-amber-100/50 border-amber-200 text-amber-600', tag: { dark: 'bg-amber-500/10 text-amber-300 border-amber-500/20', light: 'bg-amber-100 text-amber-700 border-amber-200' } },
  testing: { dark: 'from-purple-500/20 to-purple-600/5 border-purple-500/30 text-purple-400', light: 'from-purple-50 to-purple-100/50 border-purple-200 text-purple-600', tag: { dark: 'bg-purple-500/10 text-purple-300 border-purple-500/20', light: 'bg-purple-100 text-purple-700 border-purple-200' } },
  tools: { dark: 'from-cyan-500/20 to-cyan-600/5 border-cyan-500/30 text-cyan-400', light: 'from-cyan-50 to-cyan-100/50 border-cyan-200 text-cyan-600', tag: { dark: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20', light: 'bg-cyan-100 text-cyan-700 border-cyan-200' } }
};

const categoryIcons = {
  frontend: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  backend: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>,
  database: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>,
  testing: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  tools: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
};

const Skills = () => {
  const { darkMode } = useTheme();
  const { data } = useLanguage();

  const categoryOrder = ['frontend', 'backend', 'database', 'testing', 'tools'];

  return (
    <section
      id="skills"
      className={`relative py-24 md:py-32 overflow-hidden ${darkMode ? 'bg-[#0a0a14]' : 'bg-white'}`}
    >
      {/* Background decorations */}
      <div className={`absolute bottom-0 left-0 w-80 h-80 rounded-full blur-[120px] ${darkMode ? 'bg-purple-700/8' : 'bg-purple-300/12'}`} />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-14">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-widest mb-4 ${darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
            {data.skills.title}
          </div>
          <h2 className={`text-3xl md:text-5xl font-black mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {data.skills.subtitle}
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categoryOrder.map((key) => {
            const category = data.skills.categories[key];
            if (!category) return null;
            const colors = categoryColors[key] || categoryColors.tools;
            const isLarge = key === 'backend';

            return (
              <div
                key={key}
                className={`relative group p-6 rounded-2xl border bg-linear-to-br transition-all duration-300 hover:scale-[1.02] ${isLarge ? 'md:col-span-2 lg:col-span-1' : ''} ${darkMode ? colors.dark : colors.light}`}
              >
                {/* Icon + Label */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${darkMode ? 'bg-white/5' : 'bg-white/80'}`}>
                    {categoryIcons[key]}
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider">{category.label}</h3>
                  <span className={`ml-auto text-xs font-mono ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>{category.items.length}</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${darkMode ? colors.tag.dark : colors.tag.light}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
