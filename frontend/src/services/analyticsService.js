import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/analytics`;

const getAdminStats = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.get(`${API_URL}/admin`, config);
  return data;
};

const getDoctorStats = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.get(`${API_URL}/doctor`, config);
  return data;
};

const analyticsService = {
  getAdminStats,
  getDoctorStats,
};

export default analyticsService;
