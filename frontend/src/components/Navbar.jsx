import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    setProfileOpen(false);
  };

  const navLinks = [
    { path: '/', label: t('home') },
    { path: '/irrigation', label: t('waterIrrigation') },
    { path: '/land-info', label: t('landInfo') },
    { path: '/weather', label: t('weather') },
    { path: '/land-prep', label: t('landPrep') },
    { path: '/disease', label: t('diseaseDetection') },
    { path: '/chatbot', label: t('smartChatbot') },
    { path: '/schemes', label: t('schemes') },
    { path: '/crop-rotation', label: t('cropRotation') },
    { path: '/crop-calendar', label: t('cropCalendar') },
  ];

  const langLabels = { en: 'EN', hi: 'हिं', te: 'తె' };
  const currentLang = i18n.language?.slice(0, 2) || 'en';

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-800 hover:text-green-600 transition-colors">
            <span className="text-2xl">🌾</span>
            <span>AgriSmart</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-green-800 font-bold border-b-2 border-green-600'
                    : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <span>🌐</span>
                <span>{langLabels[currentLang] || 'EN'}</span>
                <span className="text-xs">▾</span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">
                  {[{ code: 'en', label: '🇺🇸 English' }, { code: 'hi', label: '🇮🇳 हिंदी' }, { code: 'te', label: '🏴 తెలుగు' }].map(l => (
                    <button
                      key={l.code}
                      onClick={() => changeLanguage(l.code)}
                      className={`w-full text-left px-4 py-3 text-sm transition-all duration-200 ${currentLang === l.code ? 'bg-green-50 font-semibold text-green-700 border-l-4 border-green-600' : 'text-gray-700 hover:bg-green-50 hover:text-green-600'}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Profile */}
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 bg-green-700 hover:bg-green-600 rounded-md text-sm transition-colors"
                >
                  <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center text-xs font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:block max-w-[80px] truncate">{user?.name}</span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-green-100 z-50">
                    <div className="px-4 py-3 border-b border-green-50">
                      <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <span>🚪</span> {t('logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="px-3 py-2 text-sm text-green-100 hover:text-white transition-colors">{t('login')}</Link>
                <Link to="/signup" className="px-3 py-2 bg-green-500 hover:bg-green-400 rounded-md text-sm font-medium transition-colors">{t('signup')}</Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-md hover:bg-green-700">
              <span className="text-xl">☰</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-4 pb-4 space-y-1 bg-green-900">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-sm text-green-100 hover:bg-green-700 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Overlay */}
      {(menuOpen || profileOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => { setMenuOpen(false); setProfileOpen(false); }} />
      )}
    </nav>
  );
}
