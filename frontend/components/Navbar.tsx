import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LOGO_URL, DEFAULT_LOGO_SVG } from '../App';

const Navbar: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const isHome = location.pathname === '/';

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.news'), path: '/news' },
    { name: t('nav.announcements'), path: '/announcements' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.leadership'), path: '/leadership' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo - Super Close to Left Corner */}
          <div className="flex items-center -ml-10 sm:-ml-26 lg:-ml-30">
            <Link to="/" className="flex items-center group">
              <div className={`w-12 h-12 rounded-full p-1 transition-all ${isScrolled ? 'bg-blue-50' : 'bg-white/20'}`}>
                <img 
                  src={LOGO_URL} 
                  alt="Logo" 
                  className="w-full h-full object-contain" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = DEFAULT_LOGO_SVG;
                  }}
                />
              </div>
              <span className={`font-bold text-lg tracking-tight hidden sm:block ml-2 transition-colors ${
                isHome && !isScrolled ? 'text-white' : 'text-gray-800'
              }`}>
                {language === 'am' ? 'ማዕከላዊ ኢትዮጵያ' : 'Central Ethiopia'}
              </span>
            </Link>
          </div>

          {/* Right Side - All navigation elements together */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  isActive(link.path)
                    ? (isHome && !isScrolled ? 'text-white border-b-2 border-white' : 'text-blue-600 border-b-2 border-blue-600')
                    : (isHome && !isScrolled ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-blue-500')
                } px-1 py-2 text-sm font-semibold transition-all whitespace-nowrap`}
              >
                {link.name}
              </Link>
            ))}

            {/* Language Switcher */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-black tracking-tighter transition-all ${
                isHome && !isScrolled ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              <i className="fa-solid fa-language text-lg"></i>
              <span>{language === 'en' ? 'አማ' : 'EN'}</span>
            </button>

            {/* Login/Admin Button */}
            {isAuthenticated ? (
              <Link 
                to="/admin" 
                className={`${
                  isHome && !isScrolled 
                    ? 'bg-white text-blue-900 hover:bg-gray-100' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all whitespace-nowrap`}
              >
                <i className="fa-solid fa-user-shield mr-2"></i>
                <span>{t('nav.dashboard')}</span>
              </Link>
            ) : (
              <Link 
                to="/login" 
                className={`${
                  isHome && !isScrolled 
                    ? 'bg-white text-blue-900 hover:bg-gray-100' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all whitespace-nowrap`}
              >
                <i className="fa-solid fa-right-to-bracket mr-2"></i>
                <span>{t('nav.login')}</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')} 
              className={isHome && !isScrolled ? 'text-white' : 'text-gray-600'}
            >
              {language === 'en' ? 'አማ' : 'EN'}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className={isHome && !isScrolled ? 'text-white' : 'text-gray-400'}
            >
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl font-semibold ${
                  isActive(link.path)
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Mobile Login/Admin */}
            <div className="pt-4 border-t border-gray-100">
              {isAuthenticated ? (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold text-center"
                >
                  <i className="fa-solid fa-user-shield mr-2"></i>
                  {t('nav.dashboard')}
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold text-center"
                >
                  <i className="fa-solid fa-right-to-bracket mr-2"></i>
                  {t('nav.login')}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;