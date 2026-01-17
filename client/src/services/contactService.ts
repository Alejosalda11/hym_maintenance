import api from './api';

interface ContactData {
  name: string;
  email: string;
  phone?: string;
  subject: 'quote' | 'service' | 'emergency' | 'other';
  message: string;
}

export const contactService = {
  // Submit contact form
  submit: async (data: ContactData) => {
    const response = await api.post('/contact', data);
    return response.data;
  },

  // Get all contacts (Admin)
  getAll: async (status?: string) => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    
    const response = await api.get(`/contact?${params.toString()}`);
    return response.data;
  },

  // Update contact status (Admin)
  updateStatus: async (id: string, status: string, response?: string) => {
    const res = await api.put(`/contact/${id}`, { status, response });
    return res.data;
  }
};