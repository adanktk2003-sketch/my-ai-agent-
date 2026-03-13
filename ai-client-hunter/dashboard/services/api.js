import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

const fetcher = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const apiService = {
  getLeads: async () => {
    const res = await fetcher.get('/leads');
    return res.data;
  },
  
  getQualifiedLeads: async () => {
    const res = await fetcher.get('/leads/qualified');
    return res.data;
  },
  
  triggerScrape: async () => {
    const res = await fetcher.post('/scrape');
    return res.data;
  },
  
  triggerGenerate: async () => {
    const res = await fetcher.post('/generate');
    return res.data;
  },
  
  triggerOutreach: async () => {
    const res = await fetcher.post('/outreach');
    return res.data;
  }
};
