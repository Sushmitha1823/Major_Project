import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { CROPS } from '../data/crops';
import { MapPin, Ruler, Leaf, Sprout } from 'lucide-react';

const soilTypes = ['Clay', 'Sandy', 'Loamy', 'Silty', 'Peaty', 'Chalky', 'Black Cotton'];

export default function LandInfo() {
  const { t } = useTranslation();
  const { token, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ land_name: '', location: '', area: '', soil_type: '', current_crop: '' });
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) { navigate('/login'); return; }
    fetchLands();
  }, [isLoggedIn]);

  const fetchLands = async () => {
    setFetchLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/land/all', { headers: { Authorization: `Bearer ${token}` } });
      setLands(res.data);
    } catch (error) {
      console.error('Fetch lands error:', error);
      setMsg({ type: 'error', text: 'Failed to fetch lands.' });
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Enhanced validation
    const errors = [];
    if (!form.land_name.trim()) errors.push('Land name is required');
    if (!form.location.trim()) errors.push('Location is required');
    if (!form.area || parseFloat(form.area) <= 0) errors.push('Valid area is required');
    if (!form.soil_type) errors.push('Soil type is required');
    if (!form.current_crop) errors.push('Current crop is required');
    
    if (errors.length > 0) {
      setMsg({ type: 'error', text: errors.join('. ') });
      return;
    }
    
    setLoading(true);
    setMsg({ type: '', text: '' });
    
    try {
      const formData = {
        land_name: form.land_name.trim(),
        location: form.location.trim(),
        area: parseFloat(form.area).toString(),
        soil_type: form.soil_type,
        current_crop: form.current_crop
      };
      
      await axios.post('http://localhost:5000/api/land/add', formData, { headers: { Authorization: `Bearer ${token}` } });
      setMsg({ type: 'success', text: 'Land added successfully!' });
      setForm({ land_name: '', location: '', area: '', soil_type: '', current_crop: '' });
      setShowForm(false);
      fetchLands();
    } catch (error) {
      console.error('Add land error:', error);
      const errorMsg = error.response?.data?.error || error.message || 'Failed to add land.';
      setMsg({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
      setTimeout(() => setMsg({ type: '', text: '' }), 5000);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this land record?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/land/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setLands(lands.filter(l => l.id !== id));
      setMsg({ type: 'success', text: 'Land deleted successfully!' });
      setTimeout(() => setMsg({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Delete land error:', error);
      const errorMsg = error.response?.data?.error || error.message || 'Failed to delete land.';
      setMsg({ type: 'error', text: errorMsg });
      setTimeout(() => setMsg({ type: '', text: '' }), 5000);
    }
  };

  const totalArea = lands.reduce((sum, land) => sum + parseFloat(land.area || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="text-4xl">🗺️</span>
                Land Information Management
              </h1>
              <p className="text-gray-600 mt-1">Track and manage your farmland records efficiently</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Land Area</p>
                <p className="text-2xl font-bold text-green-600">{totalArea.toFixed(2)} acres</p>
              </div>
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2 shadow-lg"
              >
                <span className="text-xl">➕</span>
                Add New Land
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Messages */}
      {msg.text && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className={`px-6 py-4 rounded-xl flex items-center gap-3 shadow-lg ${
            msg.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-800' 
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            <span className="text-2xl">{msg.type === 'success' ? '✅' : '⚠️'}</span>
            <span className="font-medium">{msg.text}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Land Form */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <span className="text-3xl">🌱</span>
                Add New Land Record
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Land Name</label>
                  <input
                    type="text"
                    value={form.land_name}
                    onChange={e => setForm({ ...form, land_name: e.target.value })}
                    placeholder="e.g. North Field, Main Farm"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Warangal, Telangana"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Area (acres)</label>
                  <input
                    type="number"
                    value={form.area}
                    onChange={e => setForm({ ...form, area: e.target.value })}
                    placeholder="e.g. 5.5"
                    step="0.01" min="0.1"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Soil Type</label>
                  <select
                    value={form.soil_type}
                    onChange={e => setForm({ ...form, soil_type: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
                    required
                  >
                    <option value="">Select soil type</option>
                    {soilTypes.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Current Crop</label>
                  <select
                    value={form.current_crop}
                    onChange={e => setForm({ ...form, current_crop: e.target.value })}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
                    required
                  >
                    <option value="">Select current crop</option>
                    {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Saving Land Record...
                    </>
                  ) : (
                    <>
                      <span>💾</span>
                      Save Land Record
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Lands</p>
                <p className="text-3xl font-bold text-gray-900">{lands.length}</p>
              </div>
              <MapPin size={22} className="text-gray-400 hover:scale-105 transition-transform duration-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Area</p>
                <p className="text-3xl font-bold text-green-600">{totalArea.toFixed(2)}</p>
                <p className="text-xs text-gray-500">acres</p>
              </div>
              <Ruler size={22} className="text-gray-400 hover:scale-105 transition-transform duration-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Soil Types</p>
                <p className="text-3xl font-bold text-amber-600">{new Set(lands.map(l => l.soil_type)).size}</p>
              </div>
              <Leaf size={22} className="text-gray-400 hover:scale-105 transition-transform duration-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Crops</p>
                <p className="text-3xl font-bold text-emerald-600">{new Set(lands.map(l => l.current_crop)).size}</p>
              </div>
              <Sprout size={22} className="text-gray-400 hover:scale-105 transition-transform duration-200" />
            </div>
          </div>
        </div>

        {/* Land Records Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="text-3xl">📋</span>
              My Land Records
            </h2>
          </div>

          {fetchLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <div className="animate-spin text-6xl mb-4">⏳</div>
                <p className="text-gray-600">Loading land records...</p>
              </div>
            </div>
          ) : lands.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🌾</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Land Records Found</h3>
              <p className="text-gray-500 mb-6">Start by adding your first land record to manage your farm efficiently.</p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors inline-flex items-center gap-2"
              >
                <span>➕</span>
                Add Your First Land
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Land Name</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Area</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Soil Type</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Current Crop</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Added Date</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {lands.map((land, index) => (
                    <tr key={land.id} className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <span className="text-green-600 font-bold">🌾</span>
                          </div>
                          <span className="font-semibold text-gray-900">{land.land_name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <span>📍</span>
                          {land.location}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">{parseFloat(land.area).toFixed(2)}</span>
                        <span className="text-gray-500 text-sm ml-1">acres</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          🌍 {land.soil_type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          🌱 {land.current_crop}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-sm">
                        {new Date(land.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleDelete(land.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg transition-all text-sm font-medium inline-flex items-center gap-2"
                        >
                          <span>🗑️</span>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
