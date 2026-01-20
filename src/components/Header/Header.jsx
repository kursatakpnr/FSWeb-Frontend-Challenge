import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const Header = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { language, data, toggleLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${darkMode ? 'bg-[#252128]/95 backdrop-blur-sm' : 'bg-white/95 backdrop-blur-sm'} shadow-sm`}>
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <span className={`text-2xl font-bold bg-gradient-to-r ${darkMode ? 'from-indigo-400 to-blue-400' : 'from-indigo-600 to-blue-500'} bg-clip-text text-transparent`}>
            {data.name.split(' ')[0]}
          </span>
        </div>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center space-x-8">
          <a 
            href="#skills" 
            className={`font-medium transition-all duration-200 hover:text-indigo-500 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-500 after:transition-all hover:after:w-full ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
          >
            {data.navbar.skills}
          </a>
          <a 
            href="#projects" 
            className={`font-medium transition-all duration-200 hover:text-indigo-500 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-500 after:transition-all hover:after:w-full ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
          >
            {data.navbar.projects}
          </a>
          <a 
            href="#contact" 
            className={`font-medium transition-all duration-200 hover:text-indigo-500 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-500 after:transition-all hover:after:w-full ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
          >
            {data.navbar.contact}
          </a>
        </div>

        {/* Right Side - Theme Toggle, Language Toggle, Hire Me Button */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-lg transition-all duration-200 ${darkMode ? 'bg-[#3b3a4a] text-yellow-400 hover:bg-[#4a495a]' : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'}`}
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${darkMode ? 'bg-[#3b3a4a] text-indigo-400 hover:bg-[#4a495a]' : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'}`}
          >
            {language === 'tr' ? 'EN' : 'TR'}
          </button>

          {/* Hire Me Button */}
          <a
            href="#contact"
            className="hidden md:inline-block px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-indigo-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            {data.navbar.hireMe}
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`md:hidden ${darkMode ? 'bg-[#252128]' : 'bg-white'} border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="px-6 py-4 space-y-4">
            <a 
              href="#skills" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {data.navbar.skills}
            </a>
            <a 
              href="#projects" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {data.navbar.projects}
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
            >
              {data.navbar.contact}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-lg font-semibold"
            >
              {data.navbar.hireMe}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
