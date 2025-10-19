import { useState } from 'react';
import { stockService } from '../services/stockService';
import { InsightResponse } from '../types/stock';

export const useInsights = () => {
  const [insights, setInsights] = useState<InsightResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateInsights = async (symbol: string) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log(`🧠 Gerando insights para: ${symbol}`);
      const data = await stockService.generateInsights(symbol);
      console.log('✅ Insights gerados:', data);
      setInsights(data);
    } catch (err) {
      console.error('❌ Erro ao gerar insights:', err);
      setError(err instanceof Error ? err.message : 'Erro ao gerar insights');
      setInsights(null);
    } finally {
      setLoading(false);
    }
  };

  const clearInsights = () => {
    setInsights(null);
    setError(null);
  };

  return {
    insights,
    loading,
    error,
    generateInsights,
    clearInsights
  };
};

