import axiosClient from './axiosClient';

export async function fetchPlayers() {
  const { data } = await axiosClient.get('/players');
  return data;
}

export async function createPlayer(payload) {
  const { data } = await axiosClient.post('/players', payload);
  return data;
}
