// Configurações da API
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  CACHE_TTL: parseInt(process.env.REACT_APP_CACHE_TTL || '5') * 60 * 1000, // 5 minutos
  MAX_RETRIES: parseInt(process.env.REACT_APP_MAX_RETRIES || '3'),
  DEBUG: process.env.REACT_APP_DEBUG === 'true',
  TIMEOUT: 10000, // 10 segundos
};

// Endpoints da API
export const API_ENDPOINTS = {
  // Ações Brasileiras
  BR_STOCKS: '/api/stocks',
  BR_HISTORICAL_INFO: (ticker: string) => `/api/stocks/${ticker}/historical-info`,
  BR_HISTORICAL_PRICES: (ticker: string) => `/api/stocks/${ticker}/historical-prices`,
  BR_PAGE_INFO: (ticker: string) => `/api/stocks/${ticker}/page-info`,
  
  // Ações Americanas
  USA_STOCKS: '/api/stocks-usa',
  USA_HISTORICAL_INFO: (ticker: string) => `/api/stocks-usa/${ticker}/historical-info`,
  USA_HISTORICAL_PRICES: (ticker: string) => `/api/stocks-usa/${ticker}/historical-prices`,
  
  // Geral
  HEALTH: '/health',
  GENERATE_INSIGHTS: (ticker: string) => `/api/stocks/${ticker}/generate-insights`,
};

// Configurações de cache
export const CACHE_KEYS = {
  BR_STOCKS: 'br-stocks',
  USA_STOCKS: 'usa-stocks',
  BR_HISTORICAL_INFO: (ticker: string) => `br-historical-info-${ticker}`,
  USA_HISTORICAL_INFO: (ticker: string) => `usa-historical-info-${ticker}`,
  BR_HISTORICAL_PRICES: (ticker: string) => `br-historical-prices-${ticker}`,
  USA_HISTORICAL_PRICES: (ticker: string) => `usa-historical-prices-${ticker}`,
  BR_PAGE_INFO: (ticker: string) => `br-page-info-${ticker}`,
};

