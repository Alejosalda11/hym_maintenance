import api from './api';

export interface CreateQuoteData {
  propertyType: string;
  services: string[];
  propertyDetails: {
    address: string;
    city: string;
    state: string;
    zipCode?: string;
  };
  preferredDate?: string;
  urgency: string;
  additionalNotes?: string;
  estimatedCost: number;
}

export interface Quote {
  _id: string;
  user: string;
  propertyType: string;
  services: Array<{
    service: string;
    serviceName?: string;
  }>;
  propertyDetails: {
    address: string;
    city: string;
    state: string;
    zipCode?: string;
  };
  preferredDate?: string;
  urgency: string;
  additionalNotes?: string;
  estimatedCost: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const quoteService = {
  // Create quote
  createQuote: async (data: CreateQuoteData) => {
    try {
      console.log('📝 quoteService.createQuote - Sending request');
      console.log('Data being sent:', JSON.stringify(data, null, 2));
      
      const response = await api.post('/quotes', data);
      
      console.log('✅ Quote created:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error creating quote:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      console.error('Error message:', error.message);
      throw error;
    }
  },

  // Get user's quotes
  getUserQuotes: async () => {
    try {
      console.log('📋 Fetching user quotes...');
      const response = await api.get('/quotes/my-quotes');
      console.log('✅ Quotes fetched:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error fetching quotes:', error.response?.data);
      throw error;
    }
  },

  // Get all quotes (Admin)
  getAllQuotes: async (status?: string, priority?: string) => {
    try {
      const params = new URLSearchParams();
      if (status) params.append('status', status);
      if (priority) params.append('priority', priority);
      
      const response = await api.get(`/quotes?${params.toString()}`);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error fetching all quotes:', error.response?.data);
      throw error;
    }
  },

  // Get single quote
  getQuoteById: async (id: string) => {
    try {
      const response = await api.get(`/quotes/${id}`);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error fetching quote:', error.response?.data);
      throw error;
    }
  },

  // Update quote status (Admin)
  updateQuoteStatus: async (id: string, status: string) => {
    try {
      const response = await api.put(`/quotes/${id}/status`, { status });
      return response.data;
    } catch (error: any) {
      console.error('❌ Error updating quote status:', error.response?.data);
      throw error;
    }
  },

  // Delete quote
  deleteQuote: async (id: string) => {
    try {
      const response = await api.delete(`/quotes/${id}`);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error deleting quote:', error.response?.data);
      throw error;
    }
  }
};