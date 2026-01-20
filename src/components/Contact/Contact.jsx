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
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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

  return (
    <section 
      id="contact" 
      className={`py-24 ${darkMode ? 'bg-[#1a1a2e]' : 'bg-white'}`}
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {data.contact.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-indigo-400 mx-auto mb-6 rounded-full"></div>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {data.contact.description}
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className={`p-8 rounded-2xl ${darkMode ? 'bg-[#252128]' : 'bg-[#f4f4f4]'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name Input */}
            <div>
              <label 
                htmlFor="name" 
                className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                {data.contact.form.name}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-0 ${
                  darkMode 
                    ? 'bg-[#1a1a2e] border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500' 
                    : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-indigo-500'
                }`}
                placeholder={data.contact.form.name}
              />
            </div>

            {/* Email Input */}
            <div>
              <label 
                htmlFor="email" 
                className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                {data.contact.form.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-0 ${
                  darkMode 
                    ? 'bg-[#1a1a2e] border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500' 
                    : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-indigo-500'
                }`}
                placeholder={data.contact.form.email}
              />
            </div>
          </div>

          {/* Message Input */}
          <div className="mb-6">
            <label 
              htmlFor="message" 
              className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
            >
              {data.contact.form.message}
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className={`w-full px-4 py-3.5 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-0 resize-none ${
                darkMode 
                  ? 'bg-[#1a1a2e] border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500' 
                  : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-indigo-500'
              }`}
              placeholder={data.contact.form.message}
            />
          </div>

          {/* Submit Button */}
          <div className="text-center md:text-left">
            <button
              type="submit"
              disabled={loading}
              className={`px-10 py-4 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-xl font-semibold transition-all duration-300 hover:from-indigo-700 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                darkMode ? 'focus:ring-offset-[#252128]' : 'focus:ring-offset-[#f4f4f4]'
              }`}
            >
              {loading ? data.contact.form.sending : data.contact.form.submit}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
