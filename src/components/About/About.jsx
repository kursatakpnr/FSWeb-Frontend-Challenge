import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const About = () => {
  const { darkMode } = useTheme();
  const { data } = useLanguage();

  const cardBase = `rounded-2xl border transition-all duration-300 ${darkMode ? 'bg-[#12121e] border-gray-800/60' : 'bg-white border-gray-200'}`;

  return (
    <section
      id="about"
      className={`relative py-24 md:py-32 overflow-hidden ${darkMode ? 'bg-[#0a0a14]' : 'bg-[#f5f5f7]'}`}
    >
      {/* Background accent */}
      <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] ${darkMode ? 'bg-indigo-700/8' : 'bg-indigo-300/15'}`} />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-14">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-widest mb-4 ${darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
            {data.about.title}
          </div>
          <h2 className={`text-3xl md:text-5xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {data.about.subtitle}
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Bio Card — spans 2 cols */}
          <div className={`${cardBase} p-7 md:col-span-2`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${darkMode ? 'bg-indigo-500/15 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <div className="space-y-4">
              {data.about.bio.map((paragraph, i) => (
                <p key={i} className={`text-base leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Languages Card */}
          {data.about.languages && (
            <div className={`${cardBase} p-7`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${darkMode ? 'bg-purple-500/15 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
              </div>
              <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {data.about.languages.length > 0 ? (data.about.education?.title === 'Eğitim' ? 'Diller' : 'Languages') : ''}
              </h3>
              <div className="space-y-3">
                {data.about.languages.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{item.lang}</span>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-lg ${darkMode ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>{item.level}</span>
                  </div>
                ))}
              </div>

              {/* Certificates */}
              {data.about.certificates && (
                <div className="mt-6 pt-5 border-t border-dashed border-gray-200 dark:border-gray-800">
                  <h4 className={`text-xs font-mono uppercase tracking-widest mb-3 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    {data.about.education?.title === 'Eğitim' ? 'Sertifikalar' : 'Certificates'}
                  </h4>
                  <div className="space-y-2">
                    {data.about.certificates.map((cert, i) => (
                      <p key={i} className={`text-xs leading-relaxed ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        <span className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>✓</span> {cert}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Experience Timeline — spans 2 cols */}
          <div className={`${cardBase} p-7 md:col-span-2`}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${darkMode ? 'bg-cyan-500/15 text-cyan-400' : 'bg-cyan-100 text-cyan-600'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {data.about.experience.title}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  {data.about.experience.company} · {data.about.experience.companyPeriod}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {data.about.experience.items.map((item, index) => (
                <div key={index} className={`relative pl-7 border-l-2 ${index === 0 ? (darkMode ? 'border-cyan-500/50' : 'border-cyan-500') : (darkMode ? 'border-gray-700' : 'border-gray-200')}`}>
                  <div className={`absolute -left-2 top-0.5 w-3.5 h-3.5 rounded-full border-2 ${index === 0 ? 'bg-cyan-500 border-cyan-500' : (darkMode ? 'bg-[#12121e] border-gray-600' : 'bg-white border-gray-300')}`} />
                  <p className={`text-xs font-mono uppercase tracking-wider mb-1.5 ${index === 0 ? (darkMode ? 'text-cyan-400' : 'text-cyan-600') : (darkMode ? 'text-gray-500' : 'text-gray-400')}`}>
                    {item.period}
                  </p>
                  <h4 className={`text-base font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {item.role}
                  </h4>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education Card */}
          {data.about.education && (
            <div className={`${cardBase} p-7`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${darkMode ? 'bg-amber-500/15 text-amber-400' : 'bg-amber-100 text-amber-600'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
              </div>
              <h3 className={`text-lg font-bold mb-5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {data.about.education.title}
              </h3>
              <div className="space-y-5">
                {data.about.education.items.map((item, i) => (
                  <div key={i}>
                    <p className={`text-xs font-mono tracking-wider mb-1 ${darkMode ? 'text-amber-400/70' : 'text-amber-600'}`}>{item.period}</p>
                    <h4 className={`text-sm font-bold mb-0.5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.degree}</h4>
                    <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{item.school}</p>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
