import React, { useState, useEffect } from 'react';
import axios from 'axios';
import appointmentService from '../services/appointmentService';

const AppointmentForm = ({ patientId, token, onSuccess }) => {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        // In a real app, we might have a specific endpoint for this.
        // For now, assume we can get them or hardcode for demo.
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/auth/doctors`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctors(data);
      } catch (err) {
        // Fallback for demo if endpoint doesn't exist yet
        setDoctors([{ _id: 'doc1', name: 'Dr. Smith' }, { _id: 'doc2', name: 'Dr. Jones' }]);
      }
    };

    fetchDoctors();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await appointmentService.bookAppointment({ patientId, doctorId, date }, token);
      setLoading(false);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book appointment');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500 text-sm">{error}</div>}
      
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Select Doctor</label>
        <select
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          required
        >
          <option value="">-- Choose a Doctor --</option>
          {doctors.map(doc => (
            <option key={doc._id} value={doc._id}>{doc.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">Appointment Date & Time</label>
        <input
          type="datetime-local"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition disabled:bg-blue-300"
      >
        {loading ? 'Booking...' : 'Confirm Appointment'}
      </button>
    </form>
  );
};

export default AppointmentForm;
