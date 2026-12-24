import axiosClient from './axiosClient';

export async function loginUser(credentials) {
  const { data } = await axiosClient.post('/users/login', credentials);
  return data;
}

export async function registerUser(payload) {
  const { data } = await axiosClient.post('/users/register', payload);
  return data;
}

export async function fetchUsers() {
  const { data } = await axiosClient.get('/users');
  return data;
}
