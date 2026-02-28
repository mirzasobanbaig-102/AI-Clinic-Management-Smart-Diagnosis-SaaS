import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/ai`;

const symptomCheck = async (patientId, symptoms, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.post(`${API_URL}/symptom-check`, { patientId, symptoms }, config);
  return data;
};

const getPatientDiagnosisLogs = async (patientId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.get(`${API_URL}/patient/${patientId}`, config);
  return data;
};

const aiService = {
  symptomCheck,
  getPatientDiagnosisLogs,
};

export default aiService;
