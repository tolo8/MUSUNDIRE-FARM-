import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  TrendingUp, TrendingDown, DollarSign, Pickaxe, 
  ShoppingCart, Receipt, ActivitySquare, FileBarChart, 
  ArrowUpRight, ArrowDownRight, ChevronRight
} from 'lucide-react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const StatCard = ({ title, value, icon, gradient, amount, percent, isUp, subtext }) => (
  <div className={`relative overflow-hidden rounded-3xl p-6 text-white shadow-lg ${gradient} hover:-translate-y-1 transition-transform duration-300`}>
    <div className="relative z-10">
      <p className="text-white/80 font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold mb-4">{value}</h3>
      <div className="flex items-center gap-2 text-sm font-medium">
        {isUp !== undefined && (
          <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md`}>
            {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {percent}%
          </span>
        )}
        <span className="text-white/70">{subtext}</span>
      </div>
    </div>
    <div className="absolute right-[-20px] bottom-[-20px] opacity-20 transform scale-150">
      {icon}
    </div>
  </div>
);

const PhotoCard = ({ title, value, image, link }) => (
  <a href={link} className="relative block h-48 rounded-3xl overflow-hidden group shadow-premium hover:shadow-premium-hover transition-all duration-300">
    <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
    <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
      <div>
        <h4 className="text-white font-bold text-lg leading-tight">{title}</h4>
        <p className="text-green-400 font-medium text-sm">{value}</p>
      </div>
      <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-primary-500 transition-colors">
        <ChevronRight size={16} className="text-white" />
      </div>
    </div>
  </a>
);

const QuickAction = ({ icon, label, link, color }) => (
  <a href={link} className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-premium transition-all border border-transparent hover:border-gray-100 group">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 shadow-sm ${color}`}>
      {icon}
    </div>
    <span className="text-xs font-semibold text-gray-700 text-center">{label}</span>
  </a>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('`${import.meta.env.VITE_API_URL}/api/dashboard/stats')
      .then(r => { setStats(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const months = stats?.monthlyRevenue?.map(m => m.month) || ['Jul', 'Aug', 'Sep', 'Oct'];
  const revData = stats?.monthlyRevenue?.map(m => parseFloat(m.total) || 0) || [5000, 7000, 6500, 12840];
  const expData = stats?.monthlyExpenses?.map(m => parseFloat(m.total) || 0) || [2000, 3500, 3000, 5420];
  const profitData = revData.map((r, i) => r - (expData[i] || 0));

  const revenueData = {
    labels: months,
    datasets: [
      { label: 'Revenue', data: revData, borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.1)', fill: true, tension: 0.4, borderWidth: 3, pointBackgroundColor: '#22c55e' },
      { label: 'Expenses', data: expData, borderColor: '#ef4444', backgroundColor: 'transparent', borderDash: [5, 5], tension: 0.4, borderWidth: 2, pointBackgroundColor: '#ef4444' },
      { label: 'Profit', data: profitData, borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.05)', fill: true, tension: 0.4, borderWidth: 2, pointBackgroundColor: '#f59e0b' },
    ],
  };

  const chartOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8, font: { family: 'Inter', weight: '500' } } } },
    scales: { 
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.03)' }, border: { display: false } }, 
      x: { grid: { display: false }, border: { display: false } } 
    },
    interaction: { mode: 'index', intersect: false }
  };

  const incomeDistData = {
    labels: ['Broilers', 'Layers (Eggs)', 'Mining', 'Other'],
    datasets: [{
      data: [45, 25, 20, 10],
      backgroundColor: ['#22c55e', '#f59e0b', '#3b82f6', '#8b5cf6'],
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  const totalRevenue = stats?.summary?.totalRevenue || 12840;
  const totalExpenses = stats?.summary?.totalExpenses || 5420;
  const netProfit = stats?.summary?.netProfit || 7420;
  const totalMining = stats?.summary?.miningThisMonth || 6245;

  return (
    <div className="space-y-8 pb-10">
      
      {/* Top Gradient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} 
          icon={<DollarSign size={100} />} gradient="bg-gradient-to-br from-green-500 to-green-700"
          percent="18.6" isUp={true} subtext="vs last 30 days"
        />
        <StatCard 
          title="Total Expenses" value={`$${totalExpenses.toLocaleString()}`} 
          icon={<Receipt size={100} />} gradient="bg-gradient-to-br from-red-400 to-red-600"
          percent="7.3" isUp={false} subtext="vs last 30 days"
        />
        <StatCard 
          title="Net Profit" value={`$${netProfit.toLocaleString()}`} 
          icon={<TrendingUp size={100} />} gradient="bg-gradient-to-br from-amber-400 to-amber-600"
          percent="26.9" isUp={true} subtext="vs last 30 days"
        />
        <StatCard 
          title="Mining (All Time)" value={`${totalMining.toLocaleString()} Kg`} 
          icon={<Pickaxe size={100} />} gradient="bg-gradient-to-br from-blue-500 to-blue-700"
          subtext="Total Output"
        />
      </div>

      {/* Middle Section: Charts & Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Main Chart */}
        <div className="xl:col-span-6 bg-white p-6 rounded-3xl shadow-premium border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Revenue, Expenses & Profit Trend</h3>
            <select className="bg-gray-50 border-none text-sm font-medium text-gray-600 py-1.5 px-3 rounded-lg outline-none cursor-pointer">
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-64">
            <Line data={revenueData} options={chartOpts} />
          </div>
        </div>

        {/* Donut Chart */}
        <div className="xl:col-span-3 bg-white p-6 rounded-3xl shadow-premium border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Income Distribution</h3>
          <div className="h-48 relative">
             <Doughnut data={incomeDistData} options={{ maintainAspectRatio: false, cutout: '75%', plugins: { legend: { display: false } } }} />
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-xs font-semibold text-gray-400">Total</span>
               <span className="text-xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</span>
             </div>
          </div>
          <div className="mt-6 space-y-3">
             {['Broilers', 'Layers', 'Mining', 'Other'].map((lbl, i) => (
                <div key={lbl} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                     <span className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: incomeDistData.datasets[0].backgroundColor[i]}}></span>
                     <span className="text-gray-600 font-medium">{lbl}</span>
                  </div>
                  <span className="text-gray-900 font-bold">{incomeDistData.datasets[0].data[i]}%</span>
                </div>
             ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="xl:col-span-3 bg-white p-6 rounded-3xl shadow-premium border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
             <QuickAction icon={<ShoppingCart size={22}/>} label="Add Sale" link="/sales" color="bg-green-100 text-green-600" />
             <QuickAction icon={<Receipt size={22}/>} label="Record Expense" link="/expenses" color="bg-red-100 text-red-600" />
             <QuickAction icon={<ActivitySquare size={22}/>} label="Add Activity" link="/activities" color="bg-blue-100 text-blue-600" />
             <QuickAction icon={<FileBarChart size={22}/>} label="Generate Report" link="/reports" color="bg-purple-100 text-purple-600" />
          </div>
        </div>

      </div>

      {/* Operations Photo Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <PhotoCard title="Broilers" value={`${(stats?.summary?.totalActiveBroilers || 1520).toLocaleString()} Birds`} image="/images/broilers.png" link="/broilers" />
        <PhotoCard title="Layers (Eggs)" value={`${(stats?.summary?.totalEggsYTD || 980).toLocaleString()} Layers`} image="/images/layers.png" link="/layers" />
        <PhotoCard title="Mining" value={`${totalMining.toLocaleString()} Kg`} image="/images/mining.png" link="/mining" />
        <PhotoCard title="Activities" value="12 Today" image="/images/activities.png" link="/activities" />
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden mt-8">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Recent Activities</h3>
          <a href="/activities" className="text-sm font-semibold text-primary-600 hover:text-primary-700 bg-primary-50 px-3 py-1.5 rounded-lg transition-colors">View all</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="px-6 py-4">Activity</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Person</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {!stats?.recentActivities?.length ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-400 font-medium">No recent activities found.</td></tr>
              ) : stats.recentActivities.slice(0, 5).map(a => (
                <tr key={a.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{a.activityType}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-500">{a.department}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-500">{a.personResponsible}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-400">{new Date(a.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                      a.status === 'Completed' ? 'bg-green-100 text-green-700'
                      : a.status === 'In Progress' ? 'bg-amber-100 text-amber-700'
                      : 'bg-gray-100 text-gray-700'}`}>
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;

