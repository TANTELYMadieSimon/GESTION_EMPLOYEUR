import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChart3, PieChartIcon } from 'lucide-react';

function Charts({ stats, currency = 'MGA' }) {
  const [chartType, setChartType] = useState('bar');
  const [displayData, setDisplayData] = useState([]);

  useEffect(() => {
    const totalValue = stats.total || 0;
    const minValue = stats.min || 0;
    const maxValue = stats.max || 0;
    
    setDisplayData([
      { name: 'Salaire Total', value: totalValue },
      { name: 'Salaire Minimal', value: minValue },
      { name: 'Salaire Maximal', value: maxValue }
    ]);
  }, [stats]);

  // Couleurs correspondant au Dashboard :
  // Bleu = Total, Vert = Minimal, Rouge = Maximal
  const COLORS = ['#3b82f6', '#10b981', '#ef4444'];

  const formatMGA = (value) => {
    return `${Math.round(value).toLocaleString('fr-MG')} Ar`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-semibold text-gray-800 dark:text-white">{label}</p>
          <p className="font-bold" style={{ color: payload[0].color }}>
            {formatMGA(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setChartType('bar')}
          className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
            chartType === 'bar' 
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' 
              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Histogramme
        </button>
        <button
          onClick={() => setChartType('pie')}
          className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
            chartType === 'pie' 
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' 
              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          <PieChartIcon className="w-4 h-4" />
          Camembert
        </button>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        {chartType === 'bar' ? (
          <BarChart 
            data={displayData}
            barCategoryGap="25%"
          >
            <XAxis 
              dataKey="name" 
              stroke="#888" 
              axisLine={{ stroke: '#e5e7eb' }}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              stroke="#888"
              axisLine={{ stroke: '#e5e7eb' }}
              tickLine={false}
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => {
                if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
                return value;
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '13px' }}
              iconType="circle"
            />
            <Bar 
              dataKey="value" 
              radius={[6, 6, 0, 0]}
              maxBarSize={80}
              barSize={70}
            >
              {displayData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        ) : (
          <PieChart>
            <Pie
              data={displayData}
              cx="50%"
              cy="50%"
              labelLine={true}
              label={(entry) => `${entry.name}: ${formatMGA(entry.value)}`}
              outerRadius={120}
              innerRadius={50}
              dataKey="value"
              paddingAngle={3}
            >
              {displayData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '13px' }}
              iconType="circle"
            />
          </PieChart>
        )}
      </ResponsiveContainer>
      
      <div className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4 font-medium">
        Valeurs affichées en Ariary (Ar)
      </div>
    </div>
  );
}

export default Charts;