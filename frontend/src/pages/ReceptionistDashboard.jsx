import React from 'react';
import { Link } from 'react-router-dom';

const ReceptionistDashboard = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black text-gray-900 mb-10 tracking-tight">Receptionist Portal</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Link to="/patients" className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
            <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">👥</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Manage Patients</h3>
            <p className="text-gray-500 text-sm">Register new patients and view clinical records.</p>
          </Link>

          <Link to="/appointments" className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
            <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">📅</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Appointments</h3>
            <p className="text-gray-500 text-sm">Schedule visits and manage doctor availability.</p>
          </Link>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer">
            <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">🏢</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Clinic Queue</h3>
            <p className="text-gray-500 text-sm">Monitor live patient arrivals and room assignments.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
