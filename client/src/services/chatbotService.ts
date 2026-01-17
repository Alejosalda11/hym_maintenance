import api from './api';

export const chatbotService = {
  // Send message to chatbot
  sendMessage: async (message: string) => {
    const response = await api.post('/chatbot/message', { message });
    return response.data;
  }
};