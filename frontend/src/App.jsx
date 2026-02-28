import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PatientListPage from './pages/PatientListPage';
import PatientDetailPage from './pages/PatientDetailPage';
import AppointmentListPage from './pages/AppointmentListPage';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import PatientDashboard from './pages/PatientDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          <Route 
            path="/admin-dashboard" 
            element={
              <ProtectedRoute roles={['Admin']}>
                <Layout><AdminDashboard /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/doctor-dashboard" 
            element={
              <ProtectedRoute roles={['Doctor']}>
                <Layout><DoctorDashboard /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/receptionist-dashboard" 
            element={
              <ProtectedRoute roles={['Receptionist']}>
                <Layout><ReceptionistDashboard /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/patient-dashboard" 
            element={
              <ProtectedRoute roles={['Patient']}>
                <Layout><PatientDashboard /></Layout>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/patients" 
            element={
              <ProtectedRoute roles={['Admin', 'Doctor', 'Receptionist']}>
                <Layout><PatientListPage /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/patients/:id" 
            element={
              <ProtectedRoute roles={['Admin', 'Doctor', 'Receptionist']}>
                <Layout><PatientDetailPage /></Layout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/appointments" 
            element={
              <ProtectedRoute roles={['Admin', 'Doctor', 'Receptionist']}>
                <Layout><AppointmentListPage /></Layout>
              </ProtectedRoute>
            } 
          />

          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
