import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/prescriptions`;

const createPrescription = async (prescriptionData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.post(API_URL, prescriptionData, config);
  return data;
};

const getPatientPrescriptions = async (patientId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const { data } = await axios.get(`${API_URL}/patient/${patientId}`, config);
  return data;
};

const downloadPrescription = async (id, token) => {
  const response = await axios({
    url: `${API_URL}/${id}/download`,
    method: 'GET',
    responseType: 'blob',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `prescription_${id}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.remove();
};

const prescriptionService = {
  createPrescription,
  getPatientPrescriptions,
  downloadPrescription,
};

export default prescriptionService;
