import React, { useState, useEffect } from 'react';
import { Users, DollarSign, ArrowDown, ArrowUp } from 'lucide-react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

function Dashboard() {
  const settings = useSettings();
  const [stats, setStats] = useState({ 
    totalEmployes: 0, 
    totalSalairesMGA: 0,
    minSalaireMGA: 0,
    maxSalaireMGA: 0,
    moyenneSalairesMGA: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const statsRes = await api.getStats();
      console.log('Stats après traitement:', statsRes.data);
      
      setStats({
        totalEmployes: statsRes.data.totalEmployes || 0,
        totalSalairesMGA: statsRes.data.totalSalairesMGA || 0,
        minSalaireMGA: statsRes.data.minSalaireMGA || 0,
        maxSalaireMGA: statsRes.data.maxSalaireMGA || 0,
        moyenneSalairesMGA: statsRes.data.moyenneSalairesMGA || 0
      });
      
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Formatage avec espace simple
  const formatMGA = (value) => {
    return `${Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Ar`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Données pour les graphiques - DÉPLACÉ ICI après le loading
  const barChartData = [
    {
      name: 'Min',
      Salaire: stats.minSalaireMGA,
      fill: '#22c55e'
    },
    {
      name: 'Max',
      Salaire: stats.maxSalaireMGA,
      fill: '#ef4444'
    },
    {
      name: 'Total',
      Salaire: stats.totalSalairesMGA,
      fill: '#3b82f6'
    }
  ];

  const pieChartData = [
    { name: settings.t('minSalary'), value: stats.minSalaireMGA },
    { name: settings.t('maxSalary'), value: stats.maxSalaireMGA },
    { name: settings.t('totalSalary'), value: Math.max(0, stats.totalSalairesMGA - stats.minSalaireMGA - stats.maxSalaireMGA) }
  ];

  const COLORS = ['#22c55e', '#ef4444', '#3b82f6'];

  const cards = [
    { 
      title: settings.t('totalEmployees'), 
      value: stats.totalEmployes, 
      icon: Users, 
      bgColor: 'bg-blue-500',
      isNumber: true 
    },
    { 
      title: settings.t('totalSalary'), 
      value: formatMGA(stats.totalSalairesMGA), 
      icon: DollarSign, 
      bgColor: 'bg-yellow-500'
    },
    { 
      title: settings.t('minSalary'), 
      value: formatMGA(stats.minSalaireMGA), 
      icon: ArrowDown, 
      bgColor: 'bg-green-500'
    },
    { 
      title: settings.t('maxSalary'), 
      value: formatMGA(stats.maxSalaireMGA), 
      icon: ArrowUp, 
      bgColor: 'bg-red-500'
    },
  ];

  return (
    <div className="space-y-6">
     {/* Cartes statistiques avec fonds pleins en couleur */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((card, index) => (
          <div 
            key={index} 
            className={`${card.bgColor} rounded-2xl p-5 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02]`}
          >
            <div className="bg-white/20 p-2.5 rounded-xl w-fit mb-3 backdrop-blur-sm">
              <card.icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-white/80 text-sm font-medium">{card.title}</h3>
            <p className="text-xl font-bold text-white mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Deux graphiques côte à côte */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Histogramme */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            📊 {settings.t('salaryDistribution')}
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value) => formatMGA(value)}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
              <Bar dataKey="Salaire" radius={[8, 8, 0, 0]}>
                {barChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Camembert */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            🍩 {settings.t('salaryDistribution')}
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={130}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => formatMGA(value)}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;