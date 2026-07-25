import api from './api.js';

export const leadService = {
  submitLead: async (payload) => {
    const { data } = await api.post('/leads', payload);
    return data.data;
  },

  getLeads: async (params) => {
    const { data } = await api.get('/leads', { params });
    return data.data;
  },

  getLeadById: async (id) => {
    const { data } = await api.get(`/leads/${id}`);
    return data.data;
  },

  updateStatus: async (id, status) => {
    const { data } = await api.put(`/leads/${id}`, { status });
    return data.data;
  },

  deleteLead: async (id) => {
    await api.delete(`/leads/${id}`);
  },

  getDashboardStats: async () => {
    const { data } = await api.get('/dashboard');
    return data.data;
  },
};
