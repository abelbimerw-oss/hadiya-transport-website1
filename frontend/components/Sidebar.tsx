import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LOGO_URL, DEFAULT_LOGO_SVG } from '../App';

const Sidebar: React.FC = () => {
  const { logout, user } = useAuth();
  const { t } = useLanguage();
const menuItems = [
  { name: t('admin.overview'), path: '/admin', icon: 'fa-chart-pie' },
  { name: t('admin.manage_news'), path: '/admin/news', icon: 'fa-newspaper' },
  { name: t('admin.manage_services'), path: '/admin/services', icon: 'fa-screwdriver-wrench' },
  { name: t('admin.announcements'), path: '/admin/announcements', icon: 'fa-bullhorn' },
  { name: t('admin.leadership'), path: '/admin/leadership', icon: 'fa-users' }, // Leadership
  { name: t('admin.about'), path: '/admin/about', icon: 'fa-info-circle' }, // About
  { name: t('admin.contact'), path: '/admin/contact', icon: 'fa-envelope' }, // Contact
  { name: t('admin.manage_users'), path: '/admin/users', icon: 'fa-users-cog' },
  { name: t('admin.settings'), path: '/admin/settings', icon: 'fa-sliders' },
];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col sticky top-0">
      <div className="p-6 flex items-center border-b border-gray-800">
        <div className="w-10 h-10 bg-white p-1 rounded-full mr-3 shrink-0">
           <img 
            src={LOGO_URL} 
            alt="Logo" 
            className="w-full h-full object-contain" 
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_LOGO_SVG;
            }}
          />
        </div>
        <span className="font-bold text-lg leading-tight">Bureau Panel</span>
      </div>

      <div className="flex-grow p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg transition-colors ${
                isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800'
              }`
            }
          >
            <i className={`fa-solid ${item.icon} w-6 text-center mr-3`}></i>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center p-3 rounded-xl bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white transition-all font-bold text-sm border border-red-600/20"
        >
          <i className="fa-solid fa-right-from-bracket mr-2"></i>
          {t('nav.logout')}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;