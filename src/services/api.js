import axios from 'axios';

const API_BASE_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const AUTH_USERNAME = 'coalition';
const AUTH_PASSWORD = 'skills-test';

const api = axios.create({
  baseURL: API_BASE_URL,
  auth: {
    username: AUTH_USERNAME,
    password: AUTH_PASSWORD
  }
});

export const fetchPatients = async () => {
  const response = await api.get('/patients');
  return response.data;
};

export const getJessicaTaylor = (patients) => {
  return patients.find(patient => patient.name === 'Jessica Taylor');
};
