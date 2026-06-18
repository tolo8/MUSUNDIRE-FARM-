import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Download, Upload, TrendingUp, TrendingDown, DollarSign, FileText, CheckCircle2 } from 'lucide-react';

const Reports = () => {
  const [sales, setSales] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [broilers, setBroilers] = useState([]);
  const [layers, setLayers] = useState([]);
  const [mining, setMining] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [activeTab, setActiveTab] = useState('PL');
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [s, e, b, l, m] = await Promise.all([
        axios.get('`${import.meta.env.VITE_API_URL}/api/sales'),
        axios.get('`${import.meta.env.VITE_API_URL}/api/expenses'),
        axios.get('`${import.meta.env.VITE_API_URL}/api/broilers'),
        axios.get('`${import.meta.env.VITE_API_URL}/api/layers'),
        axios.get('`${import.meta.env.VITE_API_URL}/api/mining'),
      ]);
      setSales(s.data); setExpenses(e.data);
      setBroilers(b.data); setLayers(l.data); setMining(m.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const filterByDate = (records) => {
    return records.filter(r => {
      if (dateFrom && r.date < dateFrom) return false;
      if (dateTo && r.date > dateTo) return false;
      return true;
    });
  };

  const filteredSales = filterByDate(sales);
  const filteredExpenses = filterByDate(expenses);

  const totalRevenue = filteredSales.reduce((s, r) => s + parseFloat(r.totalAmount || 0), 0);
  const totalExpenses = filteredExpenses.reduce((s, r) => s + parseFloat(r.amount || 0), 0);
  const netProfit = totalRevenue - totalExpenses;

  const exportCSV = (data, filename) => {
    if (!data.length) return alert('No data to export.');
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(r => Object.values(r).join(',')).join('\n');
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  const exportPLcsv = () => {
    const rows = [
      ['TYPE', 'DATE', 'DESCRIPTION', 'CATEGORY', 'AMOUNT'],
      ...filteredSales.map(s => ['REVENUE', s.date, s.itemName, s.category, s.totalAmount]),
      ...filteredExpenses.map(e => ['EXPENSE', e.date, e.description, e.category, `-${e.amount}`]),
      ['', '', '', 'NET PROFIT', netProfit.toFixed(2)],
    ];
    const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = `PL_Report_${dateFrom || 'all'}_to_${dateTo || 'now'}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    if (activeTab === 'PL') return alert('Cannot import directly to P&L. Please select a specific tab (e.g., Sales, Expenses) to import data.');
    fileInputRef.current.click();
  };

  const processImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImporting(true);
    
    const reader = new FileReader();
    reader.onload = async (event) => {
      const csvData = event.target.result;
      const lines = csvData.split('\n');
      const headers = lines[0].split(',');
      let successCount = 0;
      
      const endpointMap = {
        'Sales': '`${import.meta.env.VITE_API_URL}/api/sales',
        'Expenses': '`${import.meta.env.VITE_API_URL}/api/expenses',
        'Broilers': '`${import.meta.env.VITE_API_URL}/api/broilers',
        'Layers': '`${import.meta.env.VITE_API_URL}/api/layers',
        'Mining': '`${import.meta.env.VITE_API_URL}/api/mining'
      };

      const url = endpointMap[activeTab];

      for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        const currentLine = lines[i].split(',');
        const payload = {};
        headers.forEach((header, index) => {
          payload[header.trim()] = currentLine[index]?.trim();
        });
        
        try {
          delete payload.id; // Do not send existing IDs
          await axios.post(url, payload);
          successCount++;
        } catch (err) {
          console.error('Error importing row', i, err);
        }
      }
      
      alert(`Successfully imported ${successCount} records into ${activeTab}.`);
      setImporting(false);
      fetchAll();
      fileInputRef.current.value = null;
    };
    reader.readAsText(file);
  };

  const tabs = ['PL', 'Sales', 'Expenses', 'Broilers', 'Layers', 'Mining'];

  if (loading) return <div className="flex items-center justify-center h-64 text-primary-500 font-semibold">Loading reports...</div>;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="relative flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 p-8 rounded-3xl bg-white shadow-premium border border-gray-100 min-h-[160px]">
        
        
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tight mb-1">Reports & Analytics</h2>
          <p className="text-gray-500 text-sm font-medium">Generate, preview, import and export detailed operational reports.</p>
        </div>
        <div className="relative z-10 flex gap-3">
          <input type="file" accept=".csv" className="hidden" ref={fileInputRef} onChange={processImport} />
          <button onClick={handleImportClick} disabled={importing}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-sm border border-gray-200 rounded-xl font-bold hover:bg-white/30 transition-all shadow-lg">
            {importing ? <span className="animate-spin text-lg">⏳</span> : <Upload size={18} />} Import CSV
          </button>
          <button onClick={exportPLcsv}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-bold hover:bg-primary-400 transition-all shadow-lg shadow-primary-500/40">
            <Download size={18} /> Export P&L
          </button>
        </div>
      </div>

      {/* Date Filter & Summary Cards Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Date Filter */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 shadow-premium border border-gray-100">
          <p className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">📅 Filter Range</p>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">From Date</label>
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">To Date</label>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all" />
            </div>
            <button onClick={() => { setDateFrom(''); setDateTo(''); }}
              className="w-full py-2.5 border-2 border-gray-100 text-gray-600 font-semibold rounded-xl text-sm hover:bg-gray-50 transition-colors">
              Reset Filters
            </button>
          </div>
        </div>

        {/* P&L Summary Cards */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: 'Total Revenue', value: totalRevenue, icon: <TrendingUp size={32}/>, bg: 'bg-green-500', color: 'text-white', iconColor: 'text-green-200' },
            { label: 'Total Expenses', value: totalExpenses, icon: <TrendingDown size={32}/>, bg: 'bg-red-500', color: 'text-white', iconColor: 'text-red-200' },
            { label: netProfit >= 0 ? 'Net Profit' : 'Net Loss', value: Math.abs(netProfit), icon: <DollarSign size={32}/>, bg: 'bg-amber-500', color: 'text-white', iconColor: 'text-amber-200' },
          ].map(card => (
            <div key={card.label} className={`${card.bg} ${card.color} rounded-3xl p-6 shadow-lg relative overflow-hidden flex flex-col justify-center`}>
              <div className="relative z-10">
                <p className="text-white/80 font-medium mb-1 text-sm">{card.label}</p>
                <p className="text-3xl font-bold tracking-tight">${card.value.toLocaleString()}</p>
                {card.label === 'Net Profit' && <p className="text-xs text-white/70 mt-2 font-medium flex items-center gap-1"><CheckCircle2 size={12}/> Target reached</p>}
              </div>
              <div className={`absolute right-4 bottom-4 opacity-50 ${card.iconColor}`}>
                {card.icon}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Module Tabs & Tables */}
      <div className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden mt-4">
        <div className="flex overflow-x-auto p-2 bg-gray-50/50 border-b border-gray-100">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-bold whitespace-nowrap rounded-xl transition-all ${
                activeTab === tab ? 'bg-white text-primary-600 shadow-sm border border-gray-200' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}>{tab === 'PL' ? 'Profit & Loss' : tab}
            </button>
          ))}
        </div>

        <div className="p-4 flex justify-end bg-white">
            {activeTab !== 'PL' && (
              <button onClick={() => {
                const dataMap = { 'Sales': filteredSales, 'Expenses': filteredExpenses, 'Broilers': broilers, 'Layers': layers, 'Mining': mining };
                exportCSV(dataMap[activeTab], `${activeTab.toLowerCase()}_report.csv`);
              }} className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                <FileText size={16}/> Export {activeTab} CSV
              </button>
            )}
        </div>

        <div className="overflow-x-auto">
          {activeTab === 'PL' && (
            <table className="w-full text-left">
              <thead><tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-y border-gray-100">
                <th className="px-6 py-4">Date</th><th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Category</th><th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Amount</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {[...filteredSales.map(s => ({ ...s, _type: 'Revenue' })), ...filteredExpenses.map(e => ({ ...e, _type: 'Expense' }))]
                  .sort((a, b) => a.date > b.date ? -1 : 1)
                  .map((r, i) => (
                    <tr key={i} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-500 font-medium">{r.date}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{r.itemName || r.description}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{r.category}</td>
                      <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-bold ${r._type === 'Revenue' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{r._type}</span></td>
                      <td className={`px-6 py-4 text-sm text-right font-bold tracking-tight ${r._type === 'Revenue' ? 'text-green-600' : 'text-red-600'}`}>
                        {r._type === 'Revenue' ? '+' : '-'}${parseFloat(r.totalAmount || r.amount || 0).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                {!filteredSales.length && !filteredExpenses.length && (
                  <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-400 font-medium">No records in this date range.</td></tr>
                )}
              </tbody>
            </table>
          )}

          {activeTab === 'Sales' && (
              <table className="w-full text-left">
                <thead><tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-y border-gray-100">
                  <th className="px-6 py-4">Date</th><th className="px-6 py-4">Invoice</th>
                  <th className="px-6 py-4">Item</th><th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Qty</th><th className="px-6 py-4">Unit Price</th>
                  <th className="px-6 py-4">Customer</th><th className="px-6 py-4 text-right">Total</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {!filteredSales.length ? <tr><td colSpan="8" className="px-6 py-10 text-center text-gray-400 font-medium">No sales records found.</td></tr>
                  : filteredSales.map(s => (
                    <tr key={s.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-500 font-medium">{s.date}</td><td className="px-6 py-4 text-sm text-gray-500">{s.invoiceNumber || '-'}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{s.itemName}</td><td className="px-6 py-4 text-sm text-gray-500">{s.category}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 font-medium">{s.quantity}</td><td className="px-6 py-4 text-sm text-gray-500">${s.unitPrice}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{s.customerName || '-'}</td>
                      <td className="px-6 py-4 text-sm text-right font-bold text-green-600">${parseFloat(s.totalAmount).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          )}

          {activeTab === 'Expenses' && (
              <table className="w-full text-left">
                <thead><tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-y border-gray-100">
                  <th className="px-6 py-4">Date</th><th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Description</th><th className="px-6 py-4">Receipt</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {!filteredExpenses.length ? <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-400 font-medium">No expense records found.</td></tr>
                  : filteredExpenses.map(e => (
                    <tr key={e.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-500 font-medium">{e.date}</td><td className="px-6 py-4 text-sm text-gray-500">{e.category}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{e.description}</td><td className="px-6 py-4 text-sm text-gray-500">{e.receiptNumber || '-'}</td>
                      <td className="px-6 py-4 text-sm text-right font-bold text-red-600">${parseFloat(e.amount).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          )}

          {activeTab === 'Broilers' && (
              <table className="w-full text-left">
                <thead><tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-y border-gray-100">
                  <th className="px-6 py-4">Batch No.</th><th className="px-6 py-4">Arrival Date</th>
                  <th className="px-6 py-4">Initial Chicks</th><th className="px-6 py-4">Mortality</th>
                  <th className="px-6 py-4">Remaining</th><th className="px-6 py-4">Status</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {!broilers.length ? <tr><td colSpan="6" className="px-6 py-10 text-center text-gray-400 font-medium">No broiler records found.</td></tr>
                  : broilers.map(b => (
                    <tr key={b.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{b.batchNumber}</td><td className="px-6 py-4 text-sm text-gray-500 font-medium">{b.arrivalDate}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{b.numberOfChicks.toLocaleString()}</td><td className="px-6 py-4 text-sm text-red-500 font-bold">{b.mortality}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">{(b.numberOfChicks - b.mortality).toLocaleString()}</td>
                      <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-bold ${b.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
          )}

          {activeTab === 'Layers' && (
            <table className="w-full text-left">
              <thead><tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-y border-gray-100">
                <th className="px-6 py-4">Flock Name</th><th className="px-6 py-4">Start Date</th>
                <th className="px-6 py-4">Birds</th><th className="px-6 py-4">Mortality</th>
                <th className="px-6 py-4">Eggs (YTD)</th><th className="px-6 py-4">Status</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {!layers.length ? <tr><td colSpan="6" className="px-6 py-10 text-center text-gray-400 font-medium">No layer records found.</td></tr>
                : layers.map(l => (
                  <tr key={l.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{l.flockName}</td><td className="px-6 py-4 text-sm text-gray-500 font-medium">{l.startDate}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{l.numberOfBirds.toLocaleString()}</td><td className="px-6 py-4 text-sm text-red-500 font-bold">{l.mortality}</td>
                    <td className="px-6 py-4 text-sm font-bold text-amber-600">{l.dailyEggCollection.toLocaleString()}</td>
                    <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-bold ${l.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{l.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === 'Mining' && (
              <table className="w-full text-left">
                <thead><tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-y border-gray-100">
                  <th className="px-6 py-4">Date</th><th className="px-6 py-4">Mineral</th>
                  <th className="px-6 py-4">Qty (Kg)</th><th className="px-6 py-4">Equipment</th>
                  <th className="px-6 py-4">Fuel (L)</th><th className="px-6 py-4">Labour Cost</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {!mining.length ? <tr><td colSpan="6" className="px-6 py-10 text-center text-gray-400 font-medium">No mining records found.</td></tr>
                  : mining.map(m => (
                    <tr key={m.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-500 font-medium">{m.date}</td><td className="px-6 py-4 text-sm font-bold text-gray-900">{m.mineralType}</td>
                      <td className="px-6 py-4 text-sm font-bold text-amber-600">{m.quantityExtractedKg.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{m.equipmentUsed || '-'}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{m.fuelConsumptionLiters}</td>
                      <td className="px-6 py-4 text-sm text-red-600 font-bold">${m.labourCost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;

