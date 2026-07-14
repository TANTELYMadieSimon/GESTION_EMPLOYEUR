import React, { useState, useRef, useEffect } from 'react';
import { 
  HelpCircle, BookOpen, Mail, Send, Bot, User, 
  FileText, Users, Calculator, ChevronRight
} from 'lucide-react';
import { askAISmart } from '../services/aiService';
import { useSettings } from '../context/SettingsContext';

function Aide() {
  const settings = useSettings();
  const [messages, setMessages] = useState([
    { 
      role: 'bot', 
      content: '' // Sera rempli par le useEffect
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialiser et mettre à jour le message de bienvenue quand la langue change
  useEffect(() => {
    setMessages([
      { role: 'bot', content: settings.t('welcomeMessage') }
    ]);
  }, [settings.language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Questions suggérées dynamiques selon la langue
  const getSuggestedQuestions = () => {
    const lang = settings.language;
    if (lang === 'en') {
      return [
        { icon: Users, text: 'How to add an employee?' },
        { icon: Calculator, text: 'How to calculate salary?' },
        { icon: FileText, text: 'How to export to PDF?' },
      ];
    } else if (lang === 'mg') {
      return [
        { icon: Users, text: 'Ahoana no hanampiana mpiasa?' },
        { icon: Calculator, text: 'Ahoana no fikajiana ny karama?' },
        { icon: FileText, text: 'Ahoana no hanondranana amin\'ny PDF?' },
      ];
    } else {
      // Français par défaut
      return [
        { icon: Users, text: 'Comment ajouter un employé ?' },
        { icon: Calculator, text: 'Comment calculer le salaire ?' },
        { icon: FileText, text: 'Comment exporter en PDF ?' },
      ];
    }
  };

  const questionsSuggeres = getSuggestedQuestions();

  const handleSend = async (messageText) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage = { role: 'user', content: textToSend };
    setMessages(prev => [...prev, userMessage]);
    if (!messageText) setInput('');
    setIsLoading(true);

    const response = await askAISmart(textToSend, settings.language);
    
    const botMessage = { role: 'bot', content: response.answer };
    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* En-tête */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
          <HelpCircle className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          {settings.t('helpTitle')}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {settings.t('helpSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section gauche : Infos */}
        <div className="space-y-4">
          {/* Guide rapide */}
          <div className="card p-6">
            <BookOpen className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              {settings.t('quickGuide')}
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>{settings.t('goToEmployees')} <strong>{settings.t('employees')}</strong> {settings.t('manageList')}</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>{settings.t('dashboardShows')} <strong>{settings.t('dashboard')}</strong> {settings.t('showsKeyIndicators')}</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>{settings.t('statisticsShow')} <strong>{settings.t('statistics')}</strong> {settings.t('showGraphs')}</span>
              </li>
              <li className="flex items-start gap-2">
                <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>{settings.t('settingsAllow')} <strong>{settings.t('settings')}</strong> {settings.t('allowCustomize')}</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="card p-6">
            <Mail className="w-8 h-8 text-purple-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              {settings.t('contact')}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              {settings.t('needMoreHelp')}
            </p>
            <a 
              href="mailto:simonmadie2006@gmail.com" 
              className="text-blue-500 hover:text-blue-600 text-sm font-medium"
            >
              simonmadie2006@gmail.com
            </a>
          </div>
        </div>

        {/* Section droite : Chat IA */}
        <div className="lg:col-span-2 card overflow-hidden flex flex-col" style={{ height: '600px' }}>
          {/* En-tête du chat */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">{settings.t('assistantRH')}</h3>
              <p className="text-blue-100 text-xs flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                {settings.t('online')}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' 
                    ? 'bg-blue-500' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-600'
                }`}>
                  {msg.role === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className={`max-w-[80%] p-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-blue-500 text-white rounded-tr-none'
                    : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-tl-none shadow-sm'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Questions suggérées */}
          {messages.length <= 1 && (
            <div className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                {settings.t('suggestedQuestions')}
              </p>
              <div className="flex flex-wrap gap-2">
                {questionsSuggeres.map((q, index) => (
                  <button
                    key={index}
                    onClick={() => handleSend(q.text)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-xs text-gray-600 dark:text-gray-300 hover:border-blue-300 hover:text-blue-500 transition-colors"
                  >
                    <q.icon className="w-3 h-3" />
                    {q.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={settings.t('askQuestion')}
                className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                disabled={isLoading}
              />
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-white"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aide;