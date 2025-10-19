import { useState, useEffect } from 'react';
import { stockService } from '../services/stockService';
import { StockSimple } from '../types/stock';

export function useAllStocks() {
  const [stocks, setStocks] = useState<StockSimple[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchStocks = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await stockService.getPopularStocks();
      setStocks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar ações');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchStocks();
  }, []);
  
  return { stocks, loading, error, refetch: fetchStocks };
}

export function useStockSearch() {
  const [results, setResults] = useState<StockSimple[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const searchStocks = async (query: string) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await stockService.searchStocks(query);
      setResults(data.stocks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro na busca');
    } finally {
      setLoading(false);
    }
  };
  
  return { results, loading, error, searchStocks };
}

