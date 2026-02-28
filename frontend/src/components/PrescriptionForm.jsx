import React, { useState } from 'react';
import prescriptionService from '../services/prescriptionService';

const PrescriptionForm = ({ patientId, token, onSuccess }) => {
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '' }]);
  const [instructions, setInstructions] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', duration: '' }]);
  };

  const handleRemoveMedicine = (index) => {
    const newMedicines = medicines.filter((_, i) => i !== index);
    setMedicines(newMedicines);
  };

  const handleMedicineChange = (index, field, value) => {
    const newMedicines = [...medicines];
    newMedicines[index][field] = value;
    setMedicines(newMedicines);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await prescriptionService.createPrescription({ patientId, medicines, instructions }, token);
      setLoading(false);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to issue prescription');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <div className="text-red-500 text-sm">{error}</div>}
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="font-bold text-gray-700 uppercase text-xs tracking-wider">Medicines</h4>
          <button 
            type="button" 
            onClick={handleAddMedicine}
            className="text-blue-600 hover:text-blue-800 text-sm font-bold"
          >
            + Add Medicine
          </button>
        </div>

        {medicines.map((med, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-10 gap-3 items-end bg-gray-50 p-3 rounded-lg border border-gray-100">
            <div className="md:col-span-4">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Name</label>
              <input
                type="text"
                className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-400"
                placeholder="e.g. Paracetamol"
                value={med.name}
                onChange={(e) => handleMedicineChange(index, 'name', e.target.value)}
                required
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Dosage</label>
              <input
                type="text"
                className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-400"
                placeholder="e.g. 500mg"
                value={med.dosage}
                onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Duration</label>
              <input
                type="text"
                className="w-full p-2 border rounded text-sm outline-none focus:ring-1 focus:ring-blue-400"
                placeholder="e.g. 5 days"
                value={med.duration}
                onChange={(e) => handleMedicineChange(index, 'duration', e.target.value)}
                required
              />
            </div>
            <div className="md:col-span-1 text-right">
              {medicines.length > 1 && (
                <button 
                  type="button" 
                  onClick={() => handleRemoveMedicine(index)}
                  className="text-red-500 hover:text-red-700 p-2"
                >
                  &times;
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div>
        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-wider">Special Instructions</label>
        <textarea
          className="w-full p-3 border rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-400 h-24"
          placeholder="e.g. Take after meals, avoid cold drinks..."
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition disabled:bg-blue-300 shadow-md"
      >
        {loading ? 'Processing...' : 'Generate & Issue Prescription'}
      </button>
    </form>
  );
};

export default PrescriptionForm;
