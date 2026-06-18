import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const API_URL = '`${import.meta.env.VITE_API_URL}/api/sales';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialFormState = {
    date: '',
    category: 'Chicken',
    itemName: '',
    quantity: '',
    unitPrice: '',
    customerName: '',
    customerContact: '',
    invoiceNumber: ''
  };
  
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const response = await axios.get(API_URL);
      setSales(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching sales', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEditClick = (sale) => {
    setIsEditing(true);
    setEditingId(sale.id);
    setFormData({
      date: sale.date,
      category: sale.category,
      itemName: sale.itemName,
      quantity: sale.quantity,
      unitPrice: sale.unitPrice,
      customerName: sale.customerName || '',
      customerContact: sale.customerContact || '',
      invoiceNumber: sale.invoiceNumber || ''
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setShowForm(false);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      resetForm();
      fetchSales(); // Refresh data
    } catch (error) {
      console.error('Error saving sale', error);
      alert('Failed to save sale. Ensure invoice number is unique.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sale?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchSales();
      } catch (error) {
        console.error('Error deleting sale', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Container */}
      <div className="relative flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 p-8 rounded-3xl bg-white shadow-premium border border-gray-100 min-h-[160px]">
        
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-3xl font-black tracking-tight">Sales Management</h2>
            <span className="px-3 py-1 bg-green-100 border border-green-200 text-green-700 text-xs font-bold rounded-full uppercase tracking-wide backdrop-blur-sm">Revenue</span>
          </div>
          <p className="text-gray-500 text-sm font-medium">Track revenue from Chicken, Eggs, and Mining Products.</p>
        </div>
        <button 
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              setShowForm(true);
            }
          }}
          className={`relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg ${
            showForm ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-sm border border-gray-200' : 'bg-primary-500 text-white hover:bg-primary-400 shadow-primary-500/40'
          }`}
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? 'Cancel' : 'Log New Sale'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-premium border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
            {isEditing ? 'Edit Sale Record' : 'Log New Sale'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Date</label>
              <input 
                type="date" 
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
              >
                <option value="Chicken">Chicken</option>
                <option value="Eggs">Eggs</option>
                <option value="Mining Product">Mining Product</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Item Description</label>
              <input 
                type="text" 
                name="itemName"
                value={formData.itemName}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="e.g., Live Broilers, Egg Trays"
              />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Quantity</label>
              <input 
                type="number" 
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="e.g., 100"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Unit Price ($)</label>
              <input 
                type="number" 
                step="0.01"
                name="unitPrice"
                value={formData.unitPrice}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="e.g., 5.50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Invoice Number</label>
              <input 
                type="text" 
                name="invoiceNumber"
                value={formData.invoiceNumber}
                onChange={handleInputChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="Optional"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Customer Name</label>
              <input 
                type="text" 
                name="customerName"
                value={formData.customerName}
                onChange={handleInputChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Customer Contact</label>
              <input 
                type="text" 
                name="customerContact"
                value={formData.customerContact}
                onChange={handleInputChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="Optional"
              />
            </div>
            
            <div className="md:col-span-3 flex flex-col sm:flex-row justify-between items-center mt-4 pt-4 border-t border-gray-100 gap-4">
              <div className="text-xl font-bold text-gray-900 bg-gray-50 px-6 py-3 rounded-xl border border-gray-200 shadow-sm">
                Total: <span className="text-primary-600">${((parseFloat(formData.quantity) || 0) * (parseFloat(formData.unitPrice) || 0)).toFixed(2)}</span>
              </div>
              <button 
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
              >
                {isEditing ? 'Update Sale' : 'Save Sale'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-b border-gray-100">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Invoice</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4">Qty x Price</th>
                <th className="px-6 py-4">Total Amount</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-6 py-10 text-center text-primary-500 font-semibold">Loading data...</td>
                </tr>
              ) : sales.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-10 text-center text-gray-500 font-medium">No sales records found. Add one to get started.</td>
                </tr>
              ) : (
                sales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-gray-50/80 transition-colors group">
                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">{sale.date}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-500">{sale.invoiceNumber || '-'}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                        {sale.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{sale.itemName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{sale.quantity} <span className="text-gray-400">x</span> <span className="font-medium">${sale.unitPrice}</span></td>
                    <td className="px-6 py-4 text-sm font-bold text-green-600">${parseFloat(sale.totalAmount).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{sale.customerName || '-'}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button 
                        onClick={() => handleEditClick(sale)}
                        className="text-primary-600 hover:text-primary-800 p-1.5 rounded-lg hover:bg-primary-50 transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(sale.id)}
                        className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sales;

