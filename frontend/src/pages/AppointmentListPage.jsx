import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import appointmentService from '../services/appointmentService';

const AppointmentListPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user } = useAuth();

  const fetchAppointments = async () => {
    try {
      const data = await appointmentService.getAppointments(user.token);
      setAppointments(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch appointments');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [user.token]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await appointmentService.updateAppointmentStatus(id, status, user.token);
      fetchAppointments();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (loading) return <div className="p-8 text-center text-xl">Loading appointments...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Appointment Management</h1>

        {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-6">{error}</div>}

        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase text-xs">Patient</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase text-xs">Doctor</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase text-xs">Date & Time</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase text-xs">Status</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-gray-500">No appointments scheduled.</td>
                </tr>
              ) : (
                appointments.map((app) => (
                  <tr key={app._id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-900">{app.patientId?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-gray-600">{app.doctorId?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {new Date(app.date).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        app.status === 'completed' ? 'bg-green-100 text-green-700' :
                        app.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        app.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      {app.status === 'pending' && (
                        <button 
                          onClick={() => handleStatusUpdate(app._id, 'confirmed')}
                          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                        >
                          Confirm
                        </button>
                      )}
                      {(app.status === 'pending' || app.status === 'confirmed') && (
                        <button 
                          onClick={() => handleStatusUpdate(app._id, 'completed')}
                          className="text-green-600 hover:text-green-800 font-medium text-sm"
                        >
                          Complete
                        </button>
                      )}
                      {app.status !== 'cancelled' && app.status !== 'completed' && (
                        <button 
                          onClick={() => handleStatusUpdate(app._id, 'cancelled')}
                          className="text-red-600 hover:text-red-800 font-medium text-sm"
                        >
                          Cancel
                        </button>
                      )}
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

export default AppointmentListPage;
