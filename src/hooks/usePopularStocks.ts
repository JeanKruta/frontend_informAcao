import { useState, useEffect } from 'react';
import { stockService } from '../services/stockService';
import { StockSimple } from '../types/stock';

export const usePopularStocks = () => {
  const [stocks, setStocks] = useState<StockSimple[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchPopularStocks = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔄 Buscando ações populares da API...');
      const data = await stockService.getPopularStocks();
      console.log('✅ Dados recebidos da API:', data);
      setStocks(data);
    } catch (err) {
      console.error('❌ Erro na API:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
      setStocks([]);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPopularStocks();
  }, []);
  
  return {
    stocks,
    loading,
    error,
    refetch: fetchPopularStocks
  };
};



