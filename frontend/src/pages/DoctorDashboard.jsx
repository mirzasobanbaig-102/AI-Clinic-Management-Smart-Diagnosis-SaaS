import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import analyticsService from '../services/analyticsService';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const DoctorDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user } = useAuth();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await analyticsService.getDoctorStats(user.token);
        setStats(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch analytics');
        setLoading(false);
      }
    };
    fetchStats();
  }, [user.token]);

  if (loading) return <div className="p-8 text-center text-xl">Loading your stats...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Doctor Clinical Overview</h1>
          <div className="bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm text-sm font-bold text-blue-600">
            Current Month Performance
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <div className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Total Consultations</div>
              <div className="text-5xl font-black text-gray-900">{stats.totalAppointments}</div>
            </div>
            <div className="text-5xl opacity-20">📅</div>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <div className="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-2">Prescriptions Issued</div>
              <div className="text-5xl font-black text-gray-900">{stats.totalPrescriptions}</div>
            </div>
            <div className="text-5xl opacity-20">📋</div>
          </div>
        </div>

        {/* Daily Load Chart */}
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-10">
            <h3 className="font-black text-gray-900 uppercase text-xs tracking-widest">Daily Appointment Distribution</h3>
            <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest italic">Live Aggregated Data</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.dailyStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="_id" label={{ value: 'Day of Month', position: 'insideBottom', offset: -5 }} stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
