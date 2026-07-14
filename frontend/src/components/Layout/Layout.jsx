import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { LogOut } from 'lucide-react';

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();
  const fullText = 'Bienvenue Application Gestion des Employés';

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Animation typewriter qui boucle
  useEffect(() => {
    let index = 0;
    let direction = 1;
    let pauseCounter = 0;
    
    const interval = setInterval(() => {
      if (index === fullText.length && direction === 1) {
        pauseCounter++;
        if (pauseCounter < 30) return;
        pauseCounter = 0;
        direction = -1;
      }
      
      if (index === 0 && direction === -1) {
        pauseCounter++;
        if (pauseCounter < 10) return;
        pauseCounter = 0;
        direction = 1;
      }

      index += direction;
      setDisplayText(fullText.substring(0, index));
    }, 80);

    return () => clearInterval(interval);
  }, []);

  const wordColors = [
    'text-blue-600 dark:text-blue-400',
    'text-purple-600 dark:text-purple-400',
    'text-emerald-600 dark:text-emerald-400',
    'text-amber-600 dark:text-amber-400',
    'text-rose-600 dark:text-rose-400',
  ];

  const renderColoredText = () => {
    const words = displayText.split(' ');
    return (
      <>
        {words.map((word, index) => (
          <span key={index}>
            <span className={`font-bold ${wordColors[index] || 'text-gray-800 dark:text-white'}`}>
              {word}
            </span>
            {index < words.length - 1 && ' '}
          </span>
        ))}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:ml-72">
        <header className="sticky top-0 z-30 bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <h2 className="text-xl text-center w-full min-h-[28px]">
              <span className="transition-all duration-300">
                {renderColoredText()}
              </span>
              <span className="inline-block w-0.5 h-5 bg-gradient-to-b from-blue-500 to-purple-500 ml-1 animate-pulse align-middle rounded-full"></span>
            </h2>
            
            {/* Bouton déconnexion */}
            <button
              onClick={handleLogout}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors whitespace-nowrap"
              title="Déconnexion"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden xl:inline">Déconnexion</span>
            </button>
            
            <div className="w-10 lg:hidden"></div>
          </div>
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;