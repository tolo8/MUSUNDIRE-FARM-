import React, { useState, useEffect } from 'react';
import { Building2, Phone, Mail, MapPin, Globe, Save, Upload } from 'lucide-react';

const STORAGE_KEY = 'farm_profile';

const FarmProfile = () => {
  const [profile, setProfile] = useState({
    businessName: '',
    tagline: '',
    ownerName: '',
    phone: '',
    email: '',
    address: '',
    website: '',
    logo: null,
    logoPreview: null,
    farmType: 'Farm & Mining',
    currency: 'USD',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setProfile(JSON.parse(stored));
  }, []);

  const handleChange = (e) => {
    setSaved(false);
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile(prev => ({ ...prev, logoPreview: reader.result }));
      setSaved(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-white p-6 rounded-3xl shadow-premium border border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Farm Profile</h2>
          <p className="text-gray-500 text-sm mt-1">Configure your business identity for reports and invoices.</p>
        </div>
        <button onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-colors shadow-sm ${saved ? 'bg-green-500 text-white' : 'bg-primary-600 text-white hover:bg-primary-700 shadow-primary-500/30'}`}>
          <Save size={18} />
          {saved ? '✓ Saved!' : 'Save Profile'}
        </button>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl px-5 py-4 text-sm font-semibold flex items-center gap-2">
          ✅ Profile saved successfully! Changes will appear across all reports.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Logo Upload Card */}
        <div className="bg-white rounded-3xl shadow-premium border border-gray-100 p-8 flex flex-col items-center justify-center text-center">
          <div className="w-36 h-36 rounded-3xl bg-gray-50 flex items-center justify-center mb-5 overflow-hidden border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors">
            {profile.logoPreview
              ? <img src={profile.logoPreview} alt="Logo" className="w-full h-full object-cover" />
              : <Building2 size={48} className="text-gray-300" />
            }
          </div>
          <label htmlFor="logoUpload" className="cursor-pointer flex items-center gap-2 px-5 py-2.5 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-xl text-sm font-bold transition-colors border border-primary-200">
            <Upload size={16} /> Upload Logo
          </label>
          <input id="logoUpload" type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
          <p className="text-xs text-gray-400 mt-3">PNG, JPG or SVG. Max 2MB.</p>
          {profile.businessName && (
            <div className="mt-5 p-4 bg-primary-50 rounded-2xl w-full border border-primary-100">
              <p className="font-bold text-primary-800">{profile.businessName}</p>
              {profile.tagline && <p className="text-xs text-primary-500 mt-1 font-medium">{profile.tagline}</p>}
            </div>
          )}
        </div>

        {/* Business Details */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-premium border border-gray-100 p-8 space-y-6">
          <h3 className="text-base font-bold text-gray-700 border-b border-gray-100 pb-4 uppercase tracking-wide text-xs">Business Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Business Name</label>
              <input type="text" name="businessName" value={profile.businessName} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="AgriMine Holdings" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Tagline / Motto</label>
              <input type="text" name="tagline" value={profile.tagline} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="Growing the Future, Mining the Present" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Owner Name</label>
              <input type="text" name="ownerName" value={profile.ownerName} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Business Type</label>
              <select name="farmType" value={profile.farmType} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all">
                <option value="Farm & Mining">Farm & Mining</option>
                <option value="Poultry Farm Only">Poultry Farm Only</option>
                <option value="Mining Only">Mining Only</option>
              </select>
            </div>
          </div>

          <h3 className="text-base font-bold text-gray-700 border-b border-gray-100 pb-4 pt-2 uppercase tracking-wide text-xs">Contact Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide flex items-center gap-1"><Phone size={11}/> Phone</label>
              <input type="tel" name="phone" value={profile.phone} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="+1 555 000 0000" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide flex items-center gap-1"><Mail size={11}/> Email</label>
              <input type="email" name="email" value={profile.email} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="info@agramine.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide flex items-center gap-1"><Globe size={11}/> Website</label>
              <input type="url" name="website" value={profile.website} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                placeholder="https://agramine.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Currency</label>
              <select name="currency" value={profile.currency} onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all">
                <option value="USD">USD ($)</option>
                <option value="ZWL">ZWL (Z$)</option>
                <option value="ZAR">ZAR (R)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide flex items-center gap-1"><MapPin size={11}/> Address</label>
              <textarea name="address" value={profile.address} onChange={handleChange} rows={2}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all resize-none"
                placeholder="123 Farm Road, Harare, Zimbabwe" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmProfile;
