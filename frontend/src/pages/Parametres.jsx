import React, { useState } from 'react';
import { 
  Globe, Moon, Sun, Monitor, Bell, Volume2, 
  Sparkles, Type, RotateCcw, Save,
  Check, Palette, Settings
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useSettings } from '../context/SettingsContext';

function Parametres() {
  const { isDark, toggleTheme } = useTheme();
  const settings = useSettings();
  const [showSuccess, setShowSuccess] = useState(false);
  const [themeMode, setThemeMode] = useState(isDark ? 'dark' : 'light');

  const handleSave = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleReset = () => {
    settings.resetSettings();
    setThemeMode('light');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleThemeChange = (mode) => {
    setThemeMode(mode);
    if ((mode === 'dark' && !isDark) || (mode === 'light' && isDark)) {
      toggleTheme();
    }
  };

  const languages = [
    { code: 'fr', name: settings.t('french'), flag: '🇫🇷' },
    { code: 'en', name: settings.t('english'), flag: '🇬🇧' },
    { code: 'mg', name: settings.t('malagasy'), flag: '🇲🇬' },
  ];

  const fontSizes = [
    { value: 'small', label: settings.t('small'), size: 'text-sm' },
    { value: 'medium', label: settings.t('medium'), size: 'text-base' },
    { value: 'large', label: settings.t('large'), size: 'text-lg' },
  ];

  const themeOptions = [
    { value: 'light', icon: Sun, label: settings.t('lightMode') },
    { value: 'dark', icon: Moon, label: settings.t('darkMode') },
    { value: 'system', icon: Monitor, label: settings.t('systemMode') },
  ];

  return (
    <div className="min-h-screen w-full">
      {/* En-tête */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
            <Settings className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
              {settings.t('settings')}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-lg">
              {settings.t('personalize')}
            </p>
          </div>
        </div>
      </div>

      {/* Message de succès */}
      {showSuccess && (
        <div className="mb-6 p-5 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-700 rounded-xl flex items-center gap-4">
          <Check className="w-6 h-6 text-green-500" />
          <span className="text-green-700 dark:text-green-300 font-medium text-lg">
            {settings.t('saveSuccess')}
          </span>
        </div>
      )}

      {/* Grille en 2 colonnes sur grand écran */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Section Apparence */}
        <div className="card p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
              <Palette className="w-6 h-6 text-purple-500" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
              {settings.t('appearance')}
            </h2>
          </div>

          {/* Mode Thème */}
          <div className="mb-8">
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-4">
              {settings.t('theme')}
            </label>
            <div className="grid grid-cols-3 gap-4">
              {themeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleThemeChange(option.value)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center gap-3 ${
                    themeMode === option.value
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 shadow-lg shadow-purple-500/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-purple-300 hover:shadow-md'
                  }`}
                >
                  <option.icon className={`w-8 h-8 ${
                    themeMode === option.value ? 'text-purple-500' : 'text-gray-400'
                  }`} />
                  <span className={`text-base font-medium ${
                    themeMode === option.value ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Taille de police */}
          <div>
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-4">
              <Type className="w-5 h-5 inline mr-2" />
              {settings.t('fontSize')}
            </label>
            <div className="grid grid-cols-3 gap-4">
              {fontSizes.map((size) => (
                <button
                  key={size.value}
                  onClick={() => settings.setFontSize(size.value)}
                  className={`p-5 rounded-2xl border-2 transition-all duration-200 ${
                    settings.fontSize === size.value
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 shadow-lg shadow-purple-500/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-purple-300 hover:shadow-md'
                  }`}
                >
                  <span className={`font-semibold ${
                    settings.fontSize === size.value ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400'
                  } ${size.size}`}>
                    {size.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section Langue & Région */}
        <div className="card p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-blue-500" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
              {settings.t('language_region')}
            </h2>
          </div>

          {/* Langue */}
          <div className="mb-8">
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-4">
              {settings.t('language')}
            </label>
            <div className="grid grid-cols-3 gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => settings.setLanguage(lang.code)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-200 ${
                    settings.language === lang.code
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg shadow-blue-500/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="text-3xl mb-2">{lang.flag}</div>
                  <span className={`text-base font-medium ${
                    settings.language === lang.code ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {lang.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Devise - MGA uniquement */}
          <div>
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300 mb-4">
              {settings.t('currency_title')}
            </label>
            <div className="p-6 rounded-2xl border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg shadow-blue-500/20">
              <div className="flex items-center gap-4">
                <div className="text-4xl">🇲🇬</div>
                <div>
                  <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    Ar - {settings.t('ariary')} (MGA)
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Devise par défaut
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Notifications & Son - Pleine largeur */}
        <div className="card p-8 lg:col-span-2">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
              <Bell className="w-6 h-6 text-yellow-500" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
              {settings.t('notifications')} & {settings.t('sound')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Notifications */}
            <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
              <div className="flex items-center gap-4">
                <Bell className="w-6 h-6 text-gray-400" />
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white text-lg">{settings.t('notifications')}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{settings.t('alerts')}</p>
                </div>
              </div>
              <button
                onClick={() => settings.setNotifications(!settings.notifications)}
                className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                  settings.notifications ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${
                  settings.notifications ? 'translate-x-7' : 'translate-x-0.5'
                }`} />
              </button>
            </div>

            {/* Son */}
            <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
              <div className="flex items-center gap-4">
                <Volume2 className="w-6 h-6 text-gray-400" />
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white text-lg">{settings.t('sound')}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{settings.t('soundEffects')}</p>
                </div>
              </div>
              <button
                onClick={() => settings.setSound(!settings.sound)}
                className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                  settings.sound ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${
                  settings.sound ? 'translate-x-7' : 'translate-x-0.5'
                }`} />
              </button>
            </div>

            {/* Animations */}
            <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
              <div className="flex items-center gap-4">
                <Sparkles className="w-6 h-6 text-gray-400" />
                <div>
                  <p className="font-semibold text-gray-800 dark:text-white text-lg">{settings.t('animations')}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{settings.t('smoothTransitions')}</p>
                </div>
              </div>
              <button
                onClick={() => settings.setAnimations(!settings.animations)}
                className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                  settings.animations ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${
                  settings.animations ? 'translate-x-7' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Boutons d'action - Pleine largeur */}
      <div className="flex gap-6 mt-8">
        <button
          onClick={handleSave}
          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-semibold text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg shadow-purple-500/25 hover:shadow-xl"
        >
          <Save className="w-6 h-6" />
          {settings.t('save')}
        </button>
        <button
          onClick={handleReset}
          className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
        >
          <RotateCcw className="w-6 h-6" />
          {settings.t('reset')}
        </button>
      </div>
    </div>
  );
}

export default Parametres;