import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import Charts from '../components/Charts';
import { DollarSign, ArrowDown, ArrowUp, Users } from 'lucide-react';
import { useSettings } from '../context/SettingsContext'; // ← AJOUTÉ

function Statistiques() {
  const settings = useSettings(); // ← AJOUTÉ
  const [stats, setStats] = useState({ 
    totalEmployes: 0, 
    totalSalairesMGA: 0,
    minSalaireMGA: 0,
    maxSalaireMGA: 0,
    moyenneSalairesMGA: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await api.getStats();
      console.log('Stats reçues:', res.data);
      setStats(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const formatMGA = (value) => {
    return `${Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Ar`; // ← CORRIGÉ (espace simple)
  };

  // Cartes avec fonds colorés et icônes
  const statCards = [
    { 
      label: settings.t('totalHeadcount'), // ← MODIFIÉ
      value: stats.totalEmployes, 
      icon: Users,
      bgColor: 'bg-blue-500'
    },
    { 
      label: settings.t('totalSalary'), // ← MODIFIÉ
      value: formatMGA(stats.totalSalairesMGA), 
      icon: DollarSign,
      bgColor: 'bg-yellow-500'
    },
    { 
      label: settings.t('minSalary'), // ← MODIFIÉ
      value: formatMGA(stats.minSalaireMGA), 
      icon: ArrowDown,
      bgColor: 'bg-green-500'
    },
    { 
      label: settings.t('maxSalary'), // ← MODIFIÉ
      value: formatMGA(stats.maxSalaireMGA), 
      icon: ArrowUp,
      bgColor: 'bg-red-500'
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div>
      {/* En-tête centré */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          {settings.t('hrStatistics')} {/* ← MODIFIÉ */}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          {settings.t('detailedAnalysis')} {/* ← MODIFIÉ */}
        </p>
      </div>

      {/* Cartes statistiques avec fonds colorés */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div 
            key={index} 
            className={`${card.bgColor} rounded-2xl p-6 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]`}
          >
            <div className="bg-white/20 p-3 rounded-xl w-fit mb-4">
              <card.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-white/80 text-sm font-medium">{card.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Graphique + Indicateurs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            {settings.t('salaryDistribution')} {/* ← MODIFIÉ */}
          </h3>
          <Charts 
            stats={{ 
              total: stats.totalSalairesMGA,
              min: stats.minSalaireMGA,
              max: stats.maxSalaireMGA
            }}
            currency="MGA"
          />
        </div>

        {/* Indicateurs clés */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Indicateurs clés</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-700">
              <span className="text-blue-600 dark:text-blue-400 font-medium">
                {settings.t('totalSalary')} {/* ← MODIFIÉ */}
              </span>
              <span className="font-bold text-blue-800 dark:text-blue-200">
                {formatMGA(stats.totalSalairesMGA)}
              </span>
            </div>
            <div className="flex justify-between items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-700">
              <span className="text-green-600 dark:text-green-400 font-medium">
                {settings.t('minSalary')} {/* ← MODIFIÉ */}
              </span>
              <span className="font-bold text-green-800 dark:text-green-200">
                {formatMGA(stats.minSalaireMGA)}
              </span>
            </div>
            <div className="flex justify-between items-center p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-700">
              <span className="text-red-600 dark:text-red-400 font-medium">
                {settings.t('maxSalary')} {/* ← MODIFIÉ */}
              </span>
              <span className="font-bold text-red-800 dark:text-red-200">
                {formatMGA(stats.maxSalaireMGA)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Statistiques;