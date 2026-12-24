import axiosClient from './axiosClient';

export async function fetchPlayers() {
  const { data } = await axiosClient.get('/players');
  return data;
}

export async function createPlayer(payload) {
  const { data } = await axiosClient.post('/players', payload);
  return data;
}

export async function updatePlayer(id, payload) {
  const { data } = await axiosClient.put(`/players/${id}`, payload);
  return data;
}
