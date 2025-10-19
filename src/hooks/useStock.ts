import { useState, useEffect } from 'react';
import { stockService } from '../services/stockService';
import { StockData } from '../types/stock';

export function useStock(symbol: string | null) {
  const [stock, setStock] = useState<StockData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!symbol) {
      setStock(null);
      setError(null);
      return;
    }

    async function fetchStock() {
      try {
        setLoading(true);
        setError(null);
        const data = await stockService.getStockData(symbol!);
        setStock(data);
      } catch (err) {
        setError('Ação não encontrada');
        setStock(null);
      } finally {
        setLoading(false);
      }
    }

    fetchStock();
  }, [symbol]);

  return { stock, loading, error };
}