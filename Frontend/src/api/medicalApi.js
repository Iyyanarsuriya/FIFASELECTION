import axiosClient from './axiosClient';

export async function fetchMedicalCampaigns() {
  const { data } = await axiosClient.get('/medical');
  return data;
}

export async function createMedicalCampaign(payload) {
  const { data } = await axiosClient.post('/medical', payload);
  return data;
}

export async function updateMedicalCampaign(id, payload) {
  const { data } = await axiosClient.put(`/medical/${id}`, payload);
  return data;
}
