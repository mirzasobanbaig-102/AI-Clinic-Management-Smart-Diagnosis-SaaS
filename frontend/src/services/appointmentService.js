import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/appointments`;

const bookAppointment = async (appointmentData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.post(API_URL, appointmentData, config);
  return data;
};

const getAppointments = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.get(API_URL, config);
  return data;
};

const updateAppointmentStatus = async (id, status, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.put(`${API_URL}/${id}/status`, { status }, config);
  return data;
};

const getDoctorAppointments = async (doctorId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.get(`${API_URL}/doctor/${doctorId}`, config);
  return data;
};

const appointmentService = {
  bookAppointment,
  getAppointments,
  updateAppointmentStatus,
  getDoctorAppointments,
};

export default appointmentService;
