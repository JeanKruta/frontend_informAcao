import { useState } from 'react';

// Classe para tratamento global de erros da API
export class ApiErrorHandler {
  static handle(error: Error, context = ''): string {
    console.error(`Erro ${context}:`, error);
    
    // Diferentes tipos de erro
    if (error.name === 'TypeError') {
      return 'Erro de conexão. Verifique sua internet.';
    }
    
    if (error.message.includes('404')) {
      return 'Ação não encontrada.';
    }
    
    if (error.message.includes('429')) {
      return 'Muitas requisições. Aguarde um momento.';
    }
    
    if (error.message.includes('500')) {
      return 'Erro interno do servidor. Tente novamente.';
    }
    
    if (error.message.includes('CORS')) {
      return 'Erro de CORS. Verifique a configuração do servidor.';
    }
    
    if (error.message.includes('NetworkError')) {
      return 'Erro de rede. Verifique sua conexão.';
    }
    
    return error.message || 'Erro desconhecido';
  }
  
  static showNotification(message: string, type: 'error' | 'warning' | 'info' | 'success' = 'error') {
    // Implementar sistema de notificações
    console.log(`${type.toUpperCase()}: ${message}`);
    
    // Aqui você pode integrar com uma biblioteca de notificações como react-toastify
    // ou criar um sistema próprio de notificações
  }
  
  static isRetryableError(error: Error): boolean {
    const retryableErrors = [
      'NetworkError',
      'TypeError',
      '429',
      '500',
      '502',
      '503',
      '504'
    ];
    
    return retryableErrors.some(errorType => 
      error.message.includes(errorType) || error.name.includes(errorType)
    );
  }
}

// Hook para tratamento de erros em componentes React
export function useErrorHandler() {
  const [error, setError] = useState<string | null>(null);
  
  const handleError = (error: Error, context = '') => {
    const message = ApiErrorHandler.handle(error, context);
    setError(message);
    ApiErrorHandler.showNotification(message);
    return message;
  };
  
  const clearError = () => setError(null);
  
  return { error, handleError, clearError };
}

// Função para validação de tickers
export function validateTicker(ticker: string, type: 'br' | 'usa' = 'br'): boolean {
  if (!ticker || typeof ticker !== 'string') return false;
  
  if (type === 'br') {
    // Ticker brasileiro: 4 letras + 1 número (ex: BBAS3)
    return /^[A-Z]{4}[0-9]$/.test(ticker.toUpperCase());
  } else {
    // Ticker americano: 1-5 letras (ex: AAPL, GOOGL)
    return /^[A-Z]{1,5}$/.test(ticker.toUpperCase());
  }
}

// Função para detectar tipo de ticker
export function detectTickerType(ticker: string): 'br' | 'usa' | 'unknown' {
  if (validateTicker(ticker, 'br')) return 'br';
  if (validateTicker(ticker, 'usa')) return 'usa';
  return 'unknown';
}

// Cache simples para evitar requisições desnecessárias
class SimpleCache {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private ttl = 5 * 60 * 1000; // 5 minutos
  
  set(key: string, data: any) {
    this.cache.set(key, { data, timestamp: Date.now() });
  }
  
  get(key: string): any | null {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return item.data;
  }
  
  clear() {
    this.cache.clear();
  }
  
  has(key: string): boolean {
    const item = this.cache.get(key);
    if (!item) return false;
    
    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }
}

export const apiCache = new SimpleCache();
