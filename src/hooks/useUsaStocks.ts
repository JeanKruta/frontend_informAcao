import { useState, useEffect } from 'react';
import { stockService } from '../services/stockService';
import { StockSimple, HistoricalIndicator, PriceStatistics } from '../types/stock';

export function useUsaStocks() {
  const [stocks, setStocks] = useState<StockSimple[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchStocks = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await stockService.getUsaStocks();
      setStocks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar ações americanas');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchStocks();
  }, []);
  
  return { stocks, loading, error, refetch: fetchStocks };
}

export function useUsaStockDetails(ticker: string | null) {
  const [details, setDetails] = useState<{
    indicators: Record<string, HistoricalIndicator>;
    prices: any[];
    statistics: PriceStatistics;
    pageInfo?: never; // Ações americanas não têm pageInfo
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchDetails = async () => {
    if (!ticker) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Verifica se é realmente uma ação americana
      const isAmerican = /^[A-Z]{1,5}$/.test(ticker);
      
      if (!isAmerican) {
        throw new Error('Ticker não é uma ação americana válida');
      }
      
      const [indicators, prices] = await Promise.all([
        stockService.getUsaHistoricalInfo(ticker),
        stockService.getUsaHistoricalPrices(ticker)
      ]);
      
      setDetails({
        indicators,
        prices: prices.prices,
        statistics: prices.statistics
      });
    } catch (err) {
      console.error(`❌ Erro ao buscar detalhes de ${ticker}:`, err);
      setError(err instanceof Error ? err.message : 'Erro ao buscar detalhes da ação');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchDetails();
  }, [ticker]);
  
  return { details, loading, error, refetch: fetchDetails };
}
