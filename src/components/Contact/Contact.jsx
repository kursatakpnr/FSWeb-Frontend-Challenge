import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { postContactForm } from '../../api/axios';
import { toast } from 'react-toastify';

const Contact = () => {
  const { darkMode } = useTheme();
  const { data } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await postContactForm(formData);
      toast.success(data.contact.form.success);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error(data.contact.form.error);
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = `w-full px-4 py-3.5 rounded-xl border text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
    darkMode
      ? 'bg-[#12121e] border-gray-800/60 text-white placeholder-gray-600 focus:border-indigo-500'
      : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-indigo-500'
  }`;

  return (
    <section
      id="contact"
      className={`relative py-24 md:py-32 overflow-hidden ${darkMode ? 'bg-[#0a0a14]' : 'bg-white'}`}
    >
      {/* Background decorations */}
      <div className={`absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[120px] ${darkMode ? 'bg-indigo-700/10' : 'bg-indigo-300/15'}`} />
      <div className={`absolute top-20 right-10 w-16 h-16 border-2 rounded-2xl rotate-12 ${darkMode ? 'border-indigo-500/10' : 'border-indigo-300/15'}`} />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Side — Info (2 cols) */}
          <div className="lg:col-span-2">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono uppercase tracking-widest mb-4 ${darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
              {data.contact.title}
            </div>
            <h2 className={`text-3xl md:text-4xl font-black mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {data.contact.subtitle}
            </h2>

            {/* Contact info cards */}
            <div className="space-y-4 mb-8">
              <a href={`mailto:${data.contact.email}`} className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${darkMode ? 'border-gray-800/60 bg-[#12121e] hover:border-indigo-500/30' : 'border-gray-200 bg-gray-50 hover:border-indigo-300'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${darkMode ? 'bg-indigo-500/15 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className={`text-xs font-mono uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Email</p>
                  <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{data.contact.email}</p>
                </div>
              </a>

              {data.contact.phone && (
                <div className={`flex items-center gap-4 p-4 rounded-xl border ${darkMode ? 'border-gray-800/60 bg-[#12121e]' : 'border-gray-200 bg-gray-50'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${darkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-100 text-emerald-600'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className={`text-xs font-mono uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Phone</p>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{data.contact.phone}</p>
                  </div>
                </div>
              )}

              {data.contact.location && (
                <div className={`flex items-center gap-4 p-4 rounded-xl border ${darkMode ? 'border-gray-800/60 bg-[#12121e]' : 'border-gray-200 bg-gray-50'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${darkMode ? 'bg-purple-500/15 text-purple-400' : 'bg-purple-100 text-purple-600'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <div>
                    <p className={`text-xs font-mono uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Location</p>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{data.contact.location}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              <a href="https://github.com/kursatakpnr" target="_blank" rel="noopener noreferrer" className={`p-3 rounded-xl transition-all duration-300 ${darkMode ? 'text-gray-500 hover:text-white bg-[#12121e] border border-gray-800/60 hover:border-indigo-500/30' : 'text-gray-400 hover:text-gray-700 bg-gray-50 border border-gray-200 hover:border-indigo-300'}`} aria-label="GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://linkedin.com/in/kursatakpnr" target="_blank" rel="noopener noreferrer" className={`p-3 rounded-xl transition-all duration-300 ${darkMode ? 'text-gray-500 hover:text-white bg-[#12121e] border border-gray-800/60 hover:border-indigo-500/30' : 'text-gray-400 hover:text-gray-700 bg-gray-50 border border-gray-200 hover:border-indigo-300'}`} aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          {/* Right Side — Form (3 cols) */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className={`p-7 md:p-8 rounded-2xl border ${darkMode ? 'bg-[#12121e] border-gray-800/60' : 'bg-gray-50 border-gray-200'}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    {data.contact.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder={data.contact.form.name}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    {data.contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder={data.contact.form.email}
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  {data.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${inputClasses} resize-none`}
                  placeholder={data.contact.form.message}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full px-8 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed ${darkMode ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-xl shadow-indigo-600/20' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-600/25'}`}
              >
                {loading ? data.contact.form.sending : data.contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
