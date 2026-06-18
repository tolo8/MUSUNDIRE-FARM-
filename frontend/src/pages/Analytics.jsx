import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement,
  Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement,
  Title, Tooltip, Legend, Filler
);

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('`${import.meta.env.VITE_API_URL}/api/dashboard/stats')
      .then(r => { setStats(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64 text-primary-500 font-semibold animate-pulse">Loading analytics...</div>
  );

  const months = stats?.monthlyRevenue?.map(m => m.month) || ['Jan','Feb','Mar','Apr','May','Jun'];
  const revData = stats?.monthlyRevenue?.map(m => parseFloat(m.total) || 0) || [0,0,0,0,0,0];
  const expData = stats?.monthlyExpenses?.map(m => parseFloat(m.total) || 0) || [0,0,0,0,0,0];
  const profitData = revData.map((r, i) => r - (expData[i] || 0));

  const revenueChartData = {
    labels: months,
    datasets: [
      { label: 'Revenue', data: revData, borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.12)', fill: true, tension: 0.4, borderWidth: 2.5 },
      { label: 'Expenses', data: expData, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.08)', fill: true, tension: 0.4, borderWidth: 2.5 },
      { label: 'Profit', data: profitData, borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.08)', fill: true, tension: 0.4, borderWidth: 2.5, borderDash: [5,4] },
    ]
  };

  const salesCats = stats?.salesByCategory || [];
  const expCats = stats?.expensesByCategory || [];

  const salesDoughnut = {
    labels: salesCats.map(s => s.category),
    datasets: [{ data: salesCats.map(s => parseFloat(s.total) || 0), backgroundColor: ['#22c55e','#f59e0b','#6366f1','#ec4899'], borderWidth: 0 }]
  };

  const expDoughnut = {
    labels: expCats.map(e => e.category),
    datasets: [{ data: expCats.map(e => parseFloat(e.total) || 0), backgroundColor: ['#ef4444','#f97316','#eab308','#84cc16','#06b6d4','#8b5cf6','#ec4899','#6b7280'], borderWidth: 0 }]
  };

  const profitBarData = {
    labels: months,
    datasets: [{ label: 'Net Profit', data: profitData, backgroundColor: profitData.map(v => v >= 0 ? 'rgba(34,197,94,0.8)' : 'rgba(239,68,68,0.8)'), borderRadius: 10, borderSkipped: false }]
  };

  const baseOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8, font: { size: 12 } } } },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 11 } } },
      x: { grid: { display: false }, ticks: { font: { size: 11 } } }
    }
  };

  const doughnutOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, padding: 16, font: { size: 11 } } } }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="relative p-8 rounded-3xl bg-white shadow-premium border border-gray-100 min-h-[160px] flex flex-col justify-end">
        
        
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tight mb-1">Analytics &amp; Trends</h2>
          <p className="text-gray-500 text-sm font-medium">Visual insights across all operations and financials.</p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: `$${(stats?.summary?.totalRevenue || 0).toLocaleString()}`, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', icon: '💰' },
          { label: 'Total Expenses', value: `$${(stats?.summary?.totalExpenses || 0).toLocaleString()}`, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', icon: '📉' },
          { label: 'Net Profit', value: `$${(stats?.summary?.netProfit || 0).toLocaleString()}`, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', icon: '📊' },
          { label: 'Mining Output', value: `${(stats?.summary?.miningThisMonth || 0).toLocaleString()} Kg`, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', icon: '⛏️' },
        ].map(kpi => (
          <div key={kpi.label} className={`${kpi.bg} rounded-3xl p-5 border ${kpi.border} shadow-sm hover:shadow-md transition-shadow`}>
            <span className="text-2xl mb-3 block">{kpi.icon}</span>
            <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">{kpi.label}</p>
            <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue vs Expenses Trend */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-premium border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue, Expenses &amp; Profit Trend</h3>
        <div className="h-80">
          <Line data={revenueChartData} options={baseOpts} />
        </div>
      </div>

      {/* Profit Bar + Sales Doughnut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 shadow-premium border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Monthly Net Profit</h3>
          <div className="h-72">
            <Bar data={profitBarData} options={{ ...baseOpts, plugins: { legend: { display: false } } }} />
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-premium border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Sales by Category</h3>
          <div className="h-72">
            {salesCats.length > 0
              ? <Doughnut data={salesDoughnut} options={doughnutOpts} />
              : <div className="flex items-center justify-center h-full text-gray-400 text-sm font-medium">No sales data yet.</div>
            }
          </div>
        </div>
      </div>

      {/* Expense Breakdown + Farm Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-premium border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Expense Breakdown</h3>
          <div className="h-72">
            {expCats.length > 0
              ? <Doughnut data={expDoughnut} options={doughnutOpts} />
              : <div className="flex items-center justify-center h-full text-gray-400 text-sm font-medium">No expense data yet.</div>
            }
          </div>
        </div>
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-premium border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-5">Farm Overview</h3>
          <div className="space-y-3">
            {[
              { label: 'Active Broilers', value: (stats?.summary?.totalActiveBroilers || 0).toLocaleString(), unit: 'birds', icon: '🐔', color: 'bg-green-100 text-green-700' },
              { label: 'Active Layers', value: (stats?.summary?.totalActiveLayers || 0).toLocaleString(), unit: 'birds', icon: '🥚', color: 'bg-amber-100 text-amber-700' },
              { label: 'Total Eggs Collected', value: (stats?.summary?.totalEggsYTD || 0).toLocaleString(), unit: 'eggs', icon: '📦', color: 'bg-blue-100 text-blue-700' },
              { label: 'Total Minerals Extracted', value: (stats?.summary?.miningThisMonth || 0).toLocaleString(), unit: 'Kg', icon: '⛏️', color: 'bg-purple-100 text-purple-700' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <span className={`w-11 h-11 rounded-2xl ${item.color} flex items-center justify-center text-xl shadow-sm`}>{item.icon}</span>
                  <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                </div>
                <span className="font-bold text-gray-900">{item.value} <span className="text-xs text-gray-400 font-medium">{item.unit}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

