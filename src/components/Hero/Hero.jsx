import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const Hero = () => {
  const { darkMode } = useTheme();
  const { data } = useLanguage();

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center overflow-hidden ${darkMode ? 'bg-[#0a0a14]' : 'bg-[#fafafa]'}`}
    >
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-[120px] animate-pulse ${darkMode ? 'bg-purple-700/20' : 'bg-purple-300/30'}`} />
        <div className={`absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-[120px] animate-pulse ${darkMode ? 'bg-cyan-700/15' : 'bg-cyan-300/25'}`} style={{ animationDelay: '2s' }} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[100px] animate-pulse ${darkMode ? 'bg-indigo-700/10' : 'bg-indigo-300/20'}`} style={{ animationDelay: '4s' }} />
      </div>

      {/* Dot grid pattern */}
      <div className={`absolute inset-0 ${darkMode ? 'opacity-20' : 'opacity-10'}`} style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* Floating decorative shapes */}
      <div className={`absolute top-20 right-20 w-20 h-20 border-2 rounded-2xl rotate-12 ${darkMode ? 'border-indigo-500/20' : 'border-indigo-400/20'}`} />
      <div className={`absolute bottom-32 right-40 w-12 h-12 border-2 rounded-full ${darkMode ? 'border-purple-500/20' : 'border-purple-400/20'}`} />
      <div className={`absolute top-40 left-10 w-8 h-8 rounded-lg rotate-45 ${darkMode ? 'bg-cyan-500/10' : 'bg-cyan-400/10'}`} />

      <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-36 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left column — Text content */}
          <div>
            {/* Status badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-wide mb-8 ${darkMode ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {data.hero.status}
            </div>

            {/* Greeting */}
            <p className={`text-base md:text-lg font-mono tracking-wide mb-3 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
              {data.hero.greeting}
            </p>

            {/* Name */}
            <h1 className={`text-5xl sm:text-6xl md:text-7xl font-black leading-[1.05] tracking-tight mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {data.name}
            </h1>

            {/* Title with gradient */}
            <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-6 bg-linear-to-r bg-clip-text text-transparent ${darkMode ? 'from-indigo-400 via-purple-400 to-cyan-400' : 'from-indigo-600 via-purple-600 to-cyan-600'}`}>
              {data.title}
            </h2>

            {/* Headline */}
            <p className={`text-lg md:text-xl leading-relaxed max-w-xl mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {data.hero.headline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#projects"
                className={`group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-xl ${darkMode ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-600/25 hover:shadow-indigo-500/40' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/30 hover:shadow-indigo-600/50'}`}
              >
                {data.hero.cta}
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold border-2 transition-all duration-300 ${darkMode ? 'border-gray-700 text-gray-300 hover:border-indigo-500/50 hover:text-indigo-400 hover:bg-indigo-500/5' : 'border-gray-300 text-gray-700 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50'}`}
              >
                {data.hero.contactBtn}
              </a>
            </div>

            {/* Social links row */}
            <div className="flex items-center gap-4">
              <a href="https://github.com/kursatakpnr" target="_blank" rel="noopener noreferrer"
                className={`p-2.5 rounded-xl transition-all duration-300 ${darkMode ? 'text-gray-500 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-100'}`}
                aria-label="GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://linkedin.com/in/kursatakpnr" target="_blank" rel="noopener noreferrer"
                className={`p-2.5 rounded-xl transition-all duration-300 ${darkMode ? 'text-gray-500 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-100'}`}
                aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href={`mailto:${data.contact?.email || 'akpinarkursat@outlook.com'}`}
                className={`p-2.5 rounded-xl transition-all duration-300 ${darkMode ? 'text-gray-500 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-100'}`}
                aria-label="Email">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </a>
            </div>
          </div>

          {/* Right column — Code terminal card */}
          <div className="hidden lg:block">
            <div className={`relative rounded-2xl overflow-hidden shadow-2xl ${darkMode ? 'bg-[#12121e] border border-gray-800/60 shadow-black/40' : 'bg-white border border-gray-200 shadow-gray-200/60'}`}>
              {/* Terminal header */}
              <div className={`flex items-center gap-2 px-5 py-3.5 border-b ${darkMode ? 'border-gray-800/60 bg-[#0e0e1a]' : 'border-gray-100 bg-gray-50'}`}>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className={`ml-3 text-xs font-mono ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>developer.js</span>
              </div>
              {/* Code content */}
              <div className="p-5 font-mono text-sm leading-relaxed overflow-x-auto">
                <p><span className={`${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>const</span> <span className={`${darkMode ? 'text-cyan-300' : 'text-cyan-600'}`}>developer</span> <span className={`${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>=</span> {'{'}</p>
                <p className="pl-5"><span className={`${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>name</span>: <span className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>&quot;{data.name}&quot;</span>,</p>
                <p className="pl-5"><span className={`${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>role</span>: <span className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>&quot;{data.title}&quot;</span>,</p>
                <p className="pl-5"><span className={`${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>location</span>: <span className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>&quot;{data.hero.location}&quot;</span>,</p>
                <p className="pl-5"><span className={`${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>stack</span>: [</p>
                <p className="pl-10"><span className={`${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>&quot;Java&quot;</span>, <span className={`${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>&quot;Spring Boot&quot;</span>,</p>
                <p className="pl-10"><span className={`${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>&quot;React&quot;</span>, <span className={`${darkMode ? 'text-amber-400' : 'text-amber-600'}`}>&quot;SQL&quot;</span></p>
                <p className="pl-5">],</p>
                <p className="pl-5"><span className={`${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>available</span>: <span className={`${darkMode ? 'text-orange-400' : 'text-orange-600'}`}>true</span></p>
                <p>{'}'}</p>
              </div>
            </div>

            {/* Location badge floating */}
            <div className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium ${darkMode ? 'bg-[#12121e] border border-gray-800/60 text-gray-400' : 'bg-white border border-gray-200 text-gray-500'}`}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {data.hero.location}
            </div>
          </div>
        </div>

        {/* Stats row at the bottom */}
        {data.hero.stats && (
          <div className={`mt-16 pt-10 border-t grid grid-cols-3 gap-8 max-w-md ${darkMode ? 'border-gray-800/60' : 'border-gray-200'}`}>
            {data.hero.stats.map((stat, i) => (
              <div key={i}>
                <p className={`text-3xl md:text-4xl font-black ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                <p className={`text-xs font-medium mt-1 uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
