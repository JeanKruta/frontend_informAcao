import api from './api';

export const healthService = {
  async checkHealth() {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw new Error('API não está disponível');
    }
  }
};




