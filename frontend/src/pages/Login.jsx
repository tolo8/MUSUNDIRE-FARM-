import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Leaf, User, Lock, Sprout } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'Worker' });

  const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); setError(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isRegister) {
        const axios = (await import('axios')).default;
        await axios.post('`${import.meta.env.VITE_API_URL}/api/auth/register', formData);
        setIsRegister(false);
        alert('Registration successful! Please log in.');
      } else {
        await login(formData.email, formData.password);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden relative">
      {/* Full-screen background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/farm-login-bg.jpg')" }}
      />
      {/* Dark gradient overlay — stronger on right for card contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Left side — brand quote (visible on large screens) */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative z-10 p-14">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-xl shadow-green-500/40">
            <Leaf size={26} className="text-white" />
          </div>
          <div>
            <p className="text-2xl font-black text-white tracking-tight leading-none">Musundire Farm</p>
            <p className="text-xs font-semibold text-green-300 tracking-widest uppercase mt-0.5">Management System</p>
          </div>
        </div>

        {/* Quote */}
        <div className="mb-10">
          <blockquote className="text-4xl font-black text-white leading-tight mb-4">
            "Good Management Today,<br />
            <span className="text-green-400">Greater Harvest</span> Tomorrow"
          </blockquote>
          <p className="text-white/60 text-lg font-medium">Integrated Farm & Mining Operations — Precision, Profit, Progress.</p>

          <div className="mt-10 flex gap-6">
            {[
              { label: 'Broilers', icon: '🐔', color: 'from-green-500/20 to-green-600/20 border-green-500/30' },
              { label: 'Layers', icon: '🥚', color: 'from-amber-500/20 to-amber-600/20 border-amber-500/30' },
              { label: 'Mining', icon: '⛏️', color: 'from-purple-500/20 to-purple-600/20 border-purple-500/30' },
            ].map(m => (
              <div key={m.label} className={`flex flex-col items-center gap-2 px-5 py-4 rounded-2xl bg-gradient-to-br ${m.color} border backdrop-blur-md`}>
                <span className="text-2xl">{m.icon}</span>
                <span className="text-white/80 text-xs font-bold uppercase tracking-wide">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/30 text-sm">© 2025 Musundire Farm. All rights reserved.</p>
      </div>

      {/* Right side — Login Card */}
      <div className="flex-1 flex items-center justify-center relative z-10 p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-700 shadow-xl shadow-green-500/40 mb-4">
              <Leaf size={30} className="text-white" />
            </div>
            <h1 className="text-2xl font-black text-white">Musundire Farm</h1>
            <p className="text-green-300/70 text-sm mt-1">Farm & Mining Management System</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Card top accent */}
            <div className="h-1.5 bg-gradient-to-r from-green-500 via-amber-400 to-green-600" />

            <div className="p-8">
              <div className="mb-7">
                <h2 className="text-2xl font-black text-gray-900">{isRegister ? 'Create Account' : 'Welcome Back!'}</h2>
                <p className="text-gray-500 text-sm mt-1">{isRegister ? 'Register to access the management system.' : 'Sign in to continue to your account.'}</p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-5 text-sm font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {isRegister && (
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" name="username" value={formData.username} onChange={handleChange} required placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all" />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Email or Username</label>
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1.5">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide">Password</label>
                    {!isRegister && <button type="button" className="text-xs text-green-600 hover:text-green-700 font-semibold">Forgot password?</button>}
                  </div>
                  <div className="relative">
                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} required placeholder="••••••••"
                      className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {isRegister && (
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Role</label>
                    <select name="role" value={formData.role} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all">
                      <option value="Farm Owner">Farm Owner</option>
                      <option value="Manager">Manager</option>
                      <option value="Worker">Worker</option>
                    </select>
                  </div>
                )}

                {!isRegister && (
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="remember" className="w-4 h-4 accent-green-600 rounded" />
                    <label htmlFor="remember" className="text-sm text-gray-600 font-medium">Remember me</label>
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed mt-2 text-base">
                  {loading ? 'Please wait...' : (isRegister ? 'Create Account' : 'Login')}
                </button>
              </form>

              <p className="text-center text-gray-500 text-sm mt-6">
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button type="button" onClick={() => { setIsRegister(!isRegister); setError(''); }}
                  className="text-green-600 hover:text-green-700 font-bold transition-colors">
                  {isRegister ? 'Sign In' : 'Sign up'}
                </button>
              </p>
            </div>
          </div>

          {!isRegister && (
            <div className="mt-4 p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-center">
              <p className="text-white/60 text-xs">🌱 First time? Register an account to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;

