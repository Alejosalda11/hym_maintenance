import api from './api';

export const serviceService = {
  // Get all services
  getAll: async (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);
    
    const response = await api.get(`/services?${params.toString()}`);
    return response.data;
  },

  // Get single service
  getById: async (id: string) => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },

  // Create service (Admin only)
  create: async (data: any) => {
    const response = await api.post('/services', data);
    return response.data;
  },

  // Update service (Admin only)
  update: async (id: string, data: any) => {
    const response = await api.put(`/services/${id}`, data);
    return response.data;
  },

  // Delete service (Admin only)
  delete: async (id: string) => {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  }
};