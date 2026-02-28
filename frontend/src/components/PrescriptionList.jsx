import React from 'react';
import prescriptionService from '../services/prescriptionService';

const PrescriptionList = ({ prescriptions, token }) => {
  const handleDownload = async (id) => {
    try {
      await prescriptionService.downloadPrescription(id, token);
    } catch (err) {
      alert('Failed to download PDF');
    }
  };

  if (!prescriptions || prescriptions.length === 0) {
    return <p className="text-gray-500 italic">No prescriptions issued for this patient.</p>;
  }

  return (
    <div className="space-y-4">
      {prescriptions.map((p) => (
        <div key={p._id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-center group hover:border-blue-200 transition">
          <div>
            <h4 className="font-bold text-gray-800">Prescription - {new Date(p.createdAt).toLocaleDateString()}</h4>
            <p className="text-sm text-gray-500 mt-1">
              Issued by: Dr. {p.doctorId?.name || 'Unknown'} • {p.medicines.length} Medicines
            </p>
          </div>
          <button 
            onClick={() => handleDownload(p._id)}
            className="bg-white border border-gray-300 p-2 rounded-lg text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition shadow-sm"
            title="Download PDF"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};

export default PrescriptionList;
