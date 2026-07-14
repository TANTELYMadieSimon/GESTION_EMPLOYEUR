import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, Moon, Sun, Settings, HelpCircle, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';

function Sidebar({ isOpen, onClose }) {
  const { isDark, toggleTheme } = useTheme();
  const settings = useSettings();
  const { logout } = useAuth();  // ← Récupère logout
  const navigate = useNavigate();

  // Protection si settings n'est pas encore chargé
  const t = (key) => settings?.t?.(key) || key;

  const menuItems = [
    { path: '/', name: t('dashboard'), icon: LayoutDashboard },
    { path: '/employes', name: t('employees'), icon: Users },
    { path: '/statistiques', name: t('statistics'), icon: BarChart3 },
    { path: '/parametres', name: t('settings'), icon: Settings },
    { path: '/aide', name: t('help'), icon: HelpCircle },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 z-50 h-full w-72
        bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950
        dark:from-gray-900 dark:via-gray-950 dark:to-black
        shadow-2xl
        border-r border-white/10
        transition-transform duration-300
        flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Administrateur</h1>
              <p className="text-xs text-blue-300/80">Employés & Salaires</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' 
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4  border-white/10 space-y-2">
          {/* Bouton Mode sombre/clair */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 bg-white/10 hover:bg-white/20 text-white"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-blue-300" />
            )}
            <span className="font-medium">
              {isDark ? t('lightMode') : t('darkMode')}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;