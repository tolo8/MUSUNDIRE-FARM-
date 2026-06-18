import React, { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Bird, Egg, Pickaxe, ActivitySquare,
  DollarSign, Receipt, FileBarChart, BarChart3,
  Users, Building2, LogOut, Menu, X, ChevronRight, Leaf,
  Search, Bell, Sun, Moon, Cloud, Download
} from 'lucide-react';

const ALL_ROUTES = [
  { path: '/dashboard', label: 'Dashboard', keywords: ['home', 'overview', 'kpi'] },
  { path: '/analytics', label: 'Analytics', keywords: ['charts', 'trends', 'graphs'] },
  { path: '/broilers', label: 'Broilers', keywords: ['chicken', 'birds', 'batch'] },
  { path: '/layers', label: 'Layers (Eggs)', keywords: ['eggs', 'production', 'layer'] },
  { path: '/mining', label: 'Mining', keywords: ['minerals', 'excavator', 'gold', 'coal'] },
  { path: '/activities', label: 'Activities', keywords: ['tasks', 'operations', 'feed'] },
  { path: '/sales', label: 'Sales', keywords: ['revenue', 'invoice', 'customer'] },
  { path: '/expenses', label: 'Expenses', keywords: ['costs', 'receipts', 'spending'] },
  { path: '/reports', label: 'Reports', keywords: ['export', 'pdf', 'csv', 'summary'] },
  { path: '/users', label: 'User Management', keywords: ['staff', 'roles', 'access'] },
  { path: '/profile', label: 'Farm Profile', keywords: ['settings', 'business', 'logo'] },
];

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [now, setNow] = useState(new Date());
  const searchRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Dark mode: apply .dark class to <html> and persist
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const dateStr = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const searchResults = searchQuery.trim().length > 0
    ? ALL_ROUTES.filter(r =>
        r.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.keywords.some(k => k.includes(searchQuery.toLowerCase()))
      )
    : [];

  useEffect(() => {
    const handler = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearchNav = (path) => { navigate(path); setSearchQuery(''); setSearchOpen(false); };

  const handleLogout = () => { logout(); navigate('/login'); };

  const navGroups = [
    {
      label: 'Overview',
      items: [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
      ]
    },
    {
      label: 'Farm Operations',
      items: [
        { path: '/broilers', label: 'Broilers', icon: <Bird size={20} /> },
        { path: '/layers', label: 'Layers (Eggs)', icon: <Egg size={20} /> },
        { path: '/mining', label: 'Mining', icon: <Pickaxe size={20} /> },
        { path: '/activities', label: 'Activities', icon: <ActivitySquare size={20} /> },
      ]
    },
    {
      label: 'Finance',
      items: [
        { path: '/sales', label: 'Sales', icon: <DollarSign size={20} /> },
        { path: '/expenses', label: 'Expenses', icon: <Receipt size={20} /> },
        { path: '/reports', label: 'Reports', icon: <FileBarChart size={20} /> },
      ]
    },
    {
      label: 'Administration',
      items: [
        { path: '/users', label: 'Users', icon: <Users size={20} /> },
        { path: '/profile', label: 'Farm Profile', icon: <Building2 size={20} /> },
      ]
    },
  ];

  const SidebarContent = () => (
    <>
      {/* Brand */}
      <div className="flex items-center justify-between h-20 px-6 shrink-0 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <Leaf size={24} className="text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-white tracking-tight leading-none block">Musundire Farm</span>
            <span className="text-xs font-medium text-primary-400 leading-none">Management System</span>
          </div>
        </div>
        <button className="lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(false)}>
          <X size={24} />
        </button>
      </div>

      {/* Nav Groups */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
        {navGroups.map(group => (
          <div key={group.label}>
            <p className="text-[11px] font-bold text-primary-500/60 uppercase tracking-wider px-3 mb-3">{group.label}</p>
            <div className="space-y-1">
              {group.items.map(item => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-[15px] font-medium ${
                      isActive
                        ? 'bg-primary-500/10 text-primary-400'
                        : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={`transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-primary-400' : ''}`}>{item.icon}</span>
                      <span className="flex-1">{item.label}</span>
                      {isActive && <ChevronRight size={16} className="text-primary-400/60" />}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Ad / Quote area */}
      <div className="shrink-0 p-4">
        <div className="relative rounded-2xl overflow-hidden group">
          <img src="/images/landscape.png" alt="Farm Landscape" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40" onError={(e) => e.target.style.display = 'none'} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051c14] via-[#051c14]/80 to-transparent"></div>
          <div className="relative p-4 flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20 backdrop-blur-md">
               <span className="text-white font-bold text-sm">{(user?.username || 'U').charAt(0).toUpperCase()}</span>
             </div>
             <div className="flex-1 min-w-0">
               <p className="text-sm font-semibold text-white truncate">{user?.username || 'Guest'}</p>
               <p className="text-xs text-primary-400 truncate">{user?.role || 'Worker'}</p>
             </div>
             <button onClick={handleLogout} title="Logout" className="text-gray-400 hover:text-red-400 transition-colors p-2 hover:bg-white/5 rounded-lg">
               <LogOut size={18} />
             </button>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className={`flex h-screen overflow-hidden font-sans ${darkMode ? 'dark bg-[#0d1117]' : 'bg-gray-50'}`}>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-[280px] bg-[var(--color-sidebar)] flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} border-r border-white/5`}>
        <SidebarContent />
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Topbar */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 z-30 sticky top-0">
          <div className="flex items-center gap-6 flex-1">
            <button className="text-gray-500 hover:text-primary-600 lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden lg:block">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Farm & Mining Management</h1>
              <div className="flex items-center text-sm text-gray-500 gap-2 mt-0.5">
                <Leaf size={14} className="text-primary-500" />
                <span>Smart Farming. Profitable Mining. Better Future.</span>
              </div>
            </div>
            
            {/* Functional Search Bar */}
            <div className="hidden md:block ml-auto max-w-sm w-full relative" ref={searchRef}>
              <div className="flex items-center bg-gray-100/80 hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-all rounded-full px-4 py-2.5 focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:bg-white focus-within:border-primary-500">
                <Search size={18} className="text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Search anything..."
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setSearchOpen(true); }}
                  onFocus={() => setSearchOpen(true)}
                  className="bg-transparent border-none outline-none w-full text-sm text-gray-700 placeholder-gray-400"
                />
                {searchQuery && <button onClick={() => { setSearchQuery(''); setSearchOpen(false); }} className="text-gray-400 hover:text-gray-600 ml-1"><X size={14} /></button>}
              </div>
              {searchOpen && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                  {searchResults.map(r => (
                    <button key={r.path} onClick={() => handleSearchNav(r.path)}
                      className="w-full text-left px-4 py-3 hover:bg-primary-50 transition-colors flex items-center gap-3 border-b border-gray-50 last:border-0">
                      <Search size={14} className="text-primary-400 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{r.label}</p>
                        <p className="text-xs text-gray-400">{r.keywords.slice(0,3).join(', ')}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {searchOpen && searchQuery.trim().length > 0 && searchResults.length === 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 text-center">
                  <p className="text-sm text-gray-500">No results for "{searchQuery}"</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-6 ml-6">
            
            {/* Live Date & Time */}
            <div className="hidden xl:flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl px-4 py-2">
               <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{dateStr}</p>
                  <p className="text-[11px] text-gray-500 flex items-center justify-end gap-1"><Cloud size={10}/> Kadoma, Zimbabwe</p>
               </div>
               <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                  <Sun size={22} className="text-accent-500" />
                  <div>
                    <p className="text-base font-bold text-gray-900 leading-none tabular-nums">{timeStr}</p>
                    <p className="text-[10px] text-gray-500 font-medium">Live Time</p>
                  </div>
               </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Dark / Light Toggle */}
              <button
                onClick={() => setDarkMode(d => !d)}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="p-2.5 rounded-full transition-all border border-gray-200 hover:border-primary-400 hover:bg-primary-50 text-gray-500 hover:text-primary-600"
              >
                {darkMode ? <Sun size={20} className="text-accent-400" /> : <Moon size={20} />}
              </button>
              <button className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <button className="hidden sm:flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-primary-500/30 hover:shadow-primary-500/40">
                <Download size={16} />
                Export Report
              </button>
            </div>
            
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto relative bg-gray-50/50">
          <div 
            className="fixed inset-0 bg-cover bg-center transition-all duration-700 z-0 pointer-events-none" 
            style={{ 
              backgroundImage: 
                location.pathname.includes('broilers') ? "url('/images/banner-broilers.png')" :
                location.pathname.includes('layers') ? "url('/images/banner-layers.png')" :
                location.pathname.includes('mining') ? "url('/images/banner-mining.png')" :
                (location.pathname.includes('activities') || location.pathname.includes('sales')) ? "url('/images/banner-activities.png')" :
                (location.pathname.includes('reports') || location.pathname.includes('analytics')) ? "url('/images/farm-login-bg.jpg')" :
                "none",
              opacity: (location.pathname === '/dashboard' || location.pathname === '/' || location.pathname.includes('profile') || location.pathname.includes('users')) ? 0 : 1 
            }} 
          />
          <div className={`fixed inset-0 transition-all duration-700 z-0 pointer-events-none bg-white/30 ${(location.pathname === '/dashboard' || location.pathname === '/' || location.pathname.includes('profile') || location.pathname.includes('users')) ? 'opacity-0' : 'opacity-100'}`} />

          <div className="max-w-screen-2xl mx-auto p-4 sm:p-6 lg:p-8 relative z-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;

