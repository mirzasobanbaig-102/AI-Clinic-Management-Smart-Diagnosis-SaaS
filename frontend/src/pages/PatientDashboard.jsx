import React from 'react';
import { useAuth } from '../context/AuthContext';

const PatientDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Welcome, {user.name}</h1>
        <p className="text-gray-500 mb-10 font-medium italic">Your personalized health hub</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="text-6xl mb-6">🗓️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">My Appointments</h3>
            <p className="text-gray-500 text-sm mb-6">View your scheduled clinical visits and history.</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition">View All</button>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="text-6xl mb-6">💊</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">My Prescriptions</h3>
            <p className="text-gray-500 text-sm mb-6">Access and download your digital prescriptions.</p>
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition">Download PDFs</button>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-6">Recent Health Activity</h3>
          <div className="p-10 border-2 border-dashed border-gray-100 rounded-2xl text-center text-gray-400 font-medium">
            No recent activity to display.
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
