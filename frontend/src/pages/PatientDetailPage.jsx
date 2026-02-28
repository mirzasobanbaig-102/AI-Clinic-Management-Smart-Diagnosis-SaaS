import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import patientService from '../services/patientService';
import prescriptionService from '../services/prescriptionService';
import MedicalTimeline from '../components/MedicalTimeline';
import AIDiagnosisTool from '../components/AIDiagnosisTool';
import AppointmentForm from '../components/AppointmentForm';
import PrescriptionForm from '../components/PrescriptionForm';
import PrescriptionList from '../components/PrescriptionList';

const PatientDetailPage = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false);

  const { user } = useAuth();

  const fetchPatientData = async () => {
    try {
      const patientData = await patientService.getPatientById(id, user.token);
      setPatient(patientData);
      const timelineData = await patientService.getPatientTimeline(id, user.token);
      setTimeline(timelineData.timeline);
      const prescriptionData = await prescriptionService.getPatientPrescriptions(id, user.token);
      setPrescriptions(prescriptionData);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch patient details');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatientData();
  }, [id, user.token]);

  if (loading) return <div className="p-8 text-center text-xl font-medium text-gray-600 animate-pulse">Loading patient dossier...</div>;
  if (error) return <div className="p-8 text-center text-red-600 text-xl font-bold bg-red-50 rounded-xl m-8 border border-red-100">{error}</div>;
  if (!patient) return <div className="p-8 text-center text-xl text-gray-500">Patient not found in system.</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Link to="/patients" className="text-blue-600 hover:text-blue-800 mb-6 inline-flex items-center font-medium group transition">
          <span className="mr-2 group-hover:-translate-x-1 transition">&larr;</span> Back to Patient List
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200 overflow-hidden relative">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h1 className="text-4xl font-black text-gray-900 leading-tight">{patient.name}</h1>
                  <div className="flex items-center mt-2 space-x-3">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter border border-blue-100">
                      ID: {patient._id.slice(-6)}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                  <button onClick={() => { setShowAppointmentForm(!showAppointmentForm); setShowPrescriptionForm(false); }} className={`px-5 py-2.5 rounded-xl transition-all font-bold text-sm ${showAppointmentForm ? 'bg-gray-100 text-gray-700' : 'bg-white border border-gray-200 text-gray-700'}`}>
                    {showAppointmentForm ? 'Close Scheduler' : 'Book Visit'}
                  </button>
                  {user.role === 'Doctor' && (
                    <button onClick={() => { setShowPrescriptionForm(!showPrescriptionForm); setShowAppointmentForm(false); }} className={`px-5 py-2.5 rounded-xl transition-all font-bold text-sm ${showPrescriptionForm ? 'bg-indigo-900 text-white' : 'bg-blue-600 text-white'}`}>
                      {showPrescriptionForm ? 'Cancel Rx' : 'New Rx'}
                    </button>
                  )}
                </div>
              </div>

              {showAppointmentForm && (
                <div className="mb-8 p-8 bg-blue-50 rounded-2xl border border-blue-100">
                  <AppointmentForm patientId={patient._id} token={user.token} onSuccess={() => { setShowAppointmentForm(false); fetchPatientData(); }} />
                </div>
              )}

              {showPrescriptionForm && (
                <div className="mb-8 p-8 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <PrescriptionForm patientId={patient._id} token={user.token} onSuccess={() => { setShowPrescriptionForm(false); fetchPatientData(); }} />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-100 pt-8 mt-4">
                <div className="p-4 rounded-xl bg-gray-50/50">
                  <span className="text-[10px] text-gray-400 block uppercase font-black tracking-[0.2em] mb-2">Age</span>
                  <span className="text-2xl font-bold text-gray-800">{patient.age}</span>
                </div>
                <div className="p-4 rounded-xl bg-gray-50/50">
                  <span className="text-[10px] text-gray-400 block uppercase font-black tracking-[0.2em] mb-2">Gender</span>
                  <span className="text-2xl font-bold text-gray-800">{patient.gender}</span>
                </div>
                <div className="p-4 rounded-xl bg-gray-50/50">
                  <span className="text-[10px] text-gray-400 block uppercase font-black tracking-[0.2em] mb-2">Contact</span>
                  <span className="text-lg font-bold text-gray-800 truncate block">{patient.contact || 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
              <h2 className="text-2xl font-black text-gray-900 mb-8">Clinical History</h2>
              <MedicalTimeline timeline={timeline} />
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
              <h3 className="font-black text-gray-900 uppercase text-xs tracking-[0.15em] mb-6">Prescriptions</h3>
              <PrescriptionList prescriptions={prescriptions} token={user.token} />
            </div>

            {user.role === 'Doctor' && user.subscriptionPlan === 'pro' && (
              <AIDiagnosisTool patientId={patient._id} token={user.token} onAnalysisComplete={fetchPatientData} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailPage;
