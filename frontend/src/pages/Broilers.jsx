import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const API_URL = '`${import.meta.env.VITE_API_URL}/api/broilers';

const Broilers = () => {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const initialFormState = {
    batchNumber: '',
    numberOfChicks: '',
    arrivalDate: '',
    mortality: 0,
    status: 'Active'
  };
  
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    try {
      const response = await axios.get(API_URL);
      setBatches(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching batches', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEditClick = (batch) => {
    setIsEditing(true);
    setEditingId(batch.id);
    setFormData({
      batchNumber: batch.batchNumber,
      numberOfChicks: batch.numberOfChicks,
      arrivalDate: batch.arrivalDate,
      mortality: batch.mortality || 0,
      status: batch.status || 'Active'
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
      fetchBatches(); // Refresh data
    } catch (error) {
      console.error('Error saving batch', error);
      alert('Failed to save batch. Ensure batch number is unique.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this batch?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchBatches();
      } catch (error) {
        console.error('Error deleting batch', error);
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Container */}
      <div className="relative flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 p-8 rounded-3xl bg-white shadow-premium border border-gray-100 min-h-[160px]">
        
        
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tight mb-1">Broiler Management</h2>
          <p className="text-gray-500 text-sm font-medium">Manage batches, feed consumption, and mortality.</p>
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
          {showForm ? 'Cancel' : 'Add New Batch'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-premium border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
            {isEditing ? 'Edit Batch' : 'Register New Batch'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Batch Number</label>
              <input 
                type="text" 
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="e.g., B-001"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Number of Chicks</label>
              <input 
                type="number" 
                name="numberOfChicks"
                value={formData.numberOfChicks}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="e.g., 5000"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Arrival Date</label>
              <input 
                type="date" 
                name="arrivalDate"
                value={formData.arrivalDate}
                onChange={handleInputChange}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
              />
            </div>
            
            {isEditing && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Total Mortality</label>
                  <input 
                    type="number" 
                    name="mortality"
                    value={formData.mortality}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Status</label>
                  <select 
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                  >
                    <option value="Active">Active</option>
                    <option value="Sold">Sold</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </>
            )}
            
            <div className={`md:col-span-3 flex justify-end mt-4 pt-4 border-t border-gray-100`}>
              <button 
                type="submit"
                className="px-8 py-2.5 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
              >
                {isEditing ? 'Update Batch' : 'Save Batch'}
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
                <th className="px-6 py-4">Batch No.</th>
                <th className="px-6 py-4">Arrival Date</th>
                <th className="px-6 py-4">Initial Chicks</th>
                <th className="px-6 py-4">Mortality</th>
                <th className="px-6 py-4">Current Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-10 text-center text-primary-500 font-semibold">Loading data...</td>
                </tr>
              ) : batches.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-10 text-center text-gray-500 font-medium">No broiler batches found. Add one to get started.</td>
                </tr>
              ) : (
                batches.map((batch) => (
                  <tr key={batch.id} className="hover:bg-gray-50/80 transition-colors group">
                    <td className="px-6 py-4 font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{batch.batchNumber}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-500">{batch.arrivalDate}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-500">{batch.numberOfChicks.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-bold text-red-500">{batch.mortality}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">
                      {(batch.numberOfChicks - batch.mortality).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                        batch.status === 'Active' ? 'bg-green-100 text-green-700' : 
                        batch.status === 'Sold' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {batch.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button 
                        onClick={() => handleEditClick(batch)}
                        className="text-primary-600 hover:text-primary-800 p-1.5 rounded-lg hover:bg-primary-50 transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(batch.id)}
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

export default Broilers;

