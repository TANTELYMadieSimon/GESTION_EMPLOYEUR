import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Users, Lock, Eye, EyeOff, LogIn } from 'lucide-react';

function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [displayText, setDisplayText] = useState('');
  
  const fullText = 'Bienvenue sur Gestion Employeur';

  // Animation typewriter qui boucle
  useEffect(() => {
    let index = 0;
    let direction = 1;
    let pauseCounter = 0;
    
    const interval = setInterval(() => {
      // Pause à la fin du texte complet
      if (index === fullText.length && direction === 1) {
        pauseCounter++;
        if (pauseCounter < 30) return; // Pause ~2.4 secondes
        pauseCounter = 0;
        direction = -1;
      }
      
      // Pause quand tout est effacé
      if (index === 0 && direction === -1) {
        pauseCounter++;
        if (pauseCounter < 10) return; // Pause ~0.8 seconde
        pauseCounter = 0;
        direction = 1;
      }

      index += direction;
      setDisplayText(fullText.substring(0, index));
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Rediriger si déjà connecté
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    const result = login(username, password);
    
    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setError(result.message);
    }
    setIsLoading(false);
  };

  // Couleurs pour chaque mot
  const wordColors = [
    'text-white',           // Bienvenue
    'text-yellow-200',      // sur
    'text-blue-200',        // Gestion
    'text-pink-200',        // Employeur
  ];

  const renderColoredText = () => {
    const words = displayText.split(' ');
    return (
      <>
        {words.map((word, index) => (
          <span key={index}>
            <span className={`font-bold ${wordColors[index] || 'text-white'}`}>
              {word}
            </span>
            {index < words.length - 1 && ' '}
          </span>
        ))}
      </>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-4">
      {/* Carte de login */}
      <div className="w-full max-w-md">
        {/* Logo + Texte animé */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6 shadow-lg">
            <Users className="w-10 h-10 text-white" />
          </div>
          
          {/* Texte animé */}
          <h1 className="text-2xl font-bold min-h-[36px]">
            <span className="transition-all duration-300">
              {renderColoredText()}
            </span>
            <span className="inline-block w-0.5 h-6 bg-white ml-1 animate-pulse align-middle rounded-full"></span>
          </h1>
          
          <p className="text-white/70 mt-3">Connectez-vous pour continuer</p>
        </div>

        {/* Formulaire */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Message d'erreur */}
            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl flex items-center gap-3 animate-shake">
                <span className="text-red-500 text-lg">⚠️</span>
                <span className="text-red-600 dark:text-red-400 text-sm font-medium">{error}</span>
              </div>
            )}

            {/* Nom d'utilisateur */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nom d'utilisateur
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Users className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Entrez votre nom d'utilisateur"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-400 transition-all duration-200"
                  required
                  autoFocus
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Entrez votre mot de passe"
                  className="w-full pl-10 pr-12 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 dark:text-white placeholder-gray-400 transition-all duration-200"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
            </div>

            {/* Bouton connexion */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-purple-500/25 hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Se connecter
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;