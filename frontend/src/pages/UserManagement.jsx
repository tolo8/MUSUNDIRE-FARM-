import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Shield, Edit2, X } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'Worker' });
  const [error, setError] = useState('');

  const roleColors = {
    'Farm Owner': 'bg-amber-100 text-amber-800',
    'Manager': 'bg-blue-100 text-blue-800',
    'Worker': 'bg-gray-100 text-gray-700',
  };

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('`${import.meta.env.VITE_API_URL}/api/auth/users');
      setUsers(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingUser) {
        await axios.put(``${import.meta.env.VITE_API_URL}/api/auth/users/${editingUser.id}`, { role: formData.role });
      } else {
        await axios.post('`${import.meta.env.VITE_API_URL}/api/auth/register', formData);
      }
      resetForm();
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({ username: user.username, email: user.email, password: '', role: user.role });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await axios.delete(``${import.meta.env.VITE_API_URL}/api/auth/users/${id}`);
      fetchUsers();
    } catch (e) { console.error(e); }
  };

  const resetForm = () => {
    setFormData({ username: '', email: '', password: '', role: 'Worker' });
    setShowForm(false);
    setEditingUser(null);
    setError('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Container */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-white p-6 rounded-3xl shadow-premium border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">User Management</h2>
          <p className="text-gray-500 text-sm mt-1">Manage staff access and roles for your operations.</p>
        </div>
        <button onClick={() => showForm ? resetForm() : setShowForm(true)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-colors shadow-sm ${
            showForm ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-primary-600 text-white hover:bg-primary-700 shadow-primary-500/30'
          }`}>
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? 'Cancel' : 'Add User'}
        </button>
      </div>

      {/* Role Legend */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { role: 'Farm Owner', desc: 'Full access to all modules, reports and settings.', icon: '👑' },
          { role: 'Manager', desc: 'Access to operations, sales, expenses and reports.', icon: '👔' },
          { role: 'Worker', desc: 'Access to log daily activities and production data.', icon: '👷' },
        ].map(r => (
          <div key={r.role} className="bg-white rounded-3xl p-6 shadow-premium border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl bg-gray-50 p-2 rounded-2xl">{r.icon}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${roleColors[r.role]}`}>{r.role}</span>
            </div>
            <p className="text-sm text-gray-500 font-medium">{r.desc}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-premium border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">{editingUser ? 'Edit User Role' : 'Register New User'}</h3>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm font-medium">{error}</div>}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {!editingUser && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Full Name</label>
                  <input type="text" name="username" value={formData.username} onChange={handleChange} required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                    placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                    placeholder="user@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                    placeholder="••••••••" />
                </div>
              </>
            )}
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Role</label>
              <select name="role" value={formData.role} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all">
                <option value="Farm Owner">Farm Owner</option>
                <option value="Manager">Manager</option>
                <option value="Worker">Worker</option>
              </select>
            </div>
            <div className="md:col-span-2 flex justify-end mt-4 pt-4 border-t border-gray-100">
              <button type="submit" className="px-8 py-2.5 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30">
                {editingUser ? 'Update Role' : 'Create User'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-xs uppercase tracking-wider text-gray-500 font-semibold border-b border-gray-100">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Registered</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-primary-500 font-semibold">Loading users...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-500 font-medium">No users found. Create one above.</td></tr>
              ) : users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4 text-sm font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary-700">{user.username?.charAt(0).toUpperCase()}</span>
                      </div>
                      {user.username}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${roleColors[user.role] || 'bg-gray-100 text-gray-700'}`}>
                      <Shield size={12} /> {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(user)} className="text-primary-600 hover:text-primary-800 p-1.5 rounded-lg hover:bg-primary-50 transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(user.id)} className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={16} /></button>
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

export default UserManagement;

