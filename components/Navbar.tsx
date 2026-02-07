
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCMS } from '../App';
import { Menu, X, Heart, Sun, Moon } from 'lucide-react';

const Navbar: React.FC = () => {
  const { data, theme, toggleTheme } = useCMS();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Volunteer', path: '/volunteer' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white dark:bg-slate-900 shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-purple-700 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
              <img src="../Assets/logo.jpeg" alt="" />
            </div>
            <div className="hidden sm:block">
              <span className={`block font-bold text-lg leading-tight ${scrolled || theme === 'dark' ? 'text-slate-900 dark:text-white' : 'text-white'}`}>
                {data.settings.name}
              </span>
              <span className={`block text-[10px] uppercase tracking-widest ${scrolled || theme === 'dark' ? 'text-slate-500' : 'text-slate-200'}`}>
                {data.settings.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition hover:text-purple-600 ${
                  location.pathname === link.path 
                    ? 'text-purple-600' 
                    : scrolled || theme === 'dark' ? 'text-slate-600 dark:text-slate-300' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full transition ${scrolled || theme === 'dark' ? 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300' : 'text-white hover:bg-white/10'}`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link 
              to="/donate" 
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-bold shadow-lg shadow-amber-500/30 flex items-center space-x-2 transition transform hover:-translate-y-0.5"
            >
              <Heart size={18} />
              <span>Donate</span>
            </Link>
          </div>

          {/* Mobile Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <button onClick={toggleTheme} className={`${scrolled || theme === 'dark' ? 'text-slate-900 dark:text-white' : 'text-white'}`}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled || theme === 'dark' ? 'text-slate-900 dark:text-white' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 shadow-xl border-t dark:border-slate-800 animate-in fade-in slide-in-from-top-4">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block text-lg font-medium px-4 py-2 rounded-lg ${
                  location.pathname === link.path ? 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/donate"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-4 bg-amber-500 text-white font-bold rounded-xl shadow-lg"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
