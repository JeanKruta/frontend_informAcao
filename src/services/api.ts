// Configuração da API - mantida para compatibilidade com código existente
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Função utilitária para fazer requisições com tratamento de erro
export const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };
  
  const config = { ...defaultOptions, ...options };
  
  console.log(`🚀 Fazendo requisição para: ${config.method || 'GET'} ${url}`);
  
  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || `HTTP ${response.status}`);
    }
    
    console.log(`✅ Resposta recebida de: ${url}`);
    return data;
  } catch (error) {
    console.error(`❌ Erro na requisição ${endpoint}:`, error);
    throw error;
  }
};

// Função com retry e backoff exponencial
export const apiRequestWithRetry = async (endpoint: string, options: RequestInit = {}, maxRetries = 3) => {
  let lastError;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await apiRequest(endpoint, options);
    } catch (error) {
      lastError = error;
      
      if (attempt === maxRetries) {
        throw error;
      }
      
      // Backoff exponencial
      const delay = Math.pow(2, attempt) * 1000;
      console.log(`Tentativa ${attempt} falhou. Tentando novamente em ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw lastError;
};

