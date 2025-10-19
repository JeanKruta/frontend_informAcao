import { useState, useEffect } from 'react';
import { stockService } from '../services/stockService';
import { StockSimple, HistoricalIndicator, PriceStatistics, PageInfo } from '../types/stock';

export function useBrStocks() {
  const [stocks, setStocks] = useState<StockSimple[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchStocks = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await stockService.getBrStocks();
      setStocks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar ações brasileiras');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchStocks();
  }, []);
  
  return { stocks, loading, error, refetch: fetchStocks };
}

export function useBrStockDetails(ticker: string | null) {
  const [details, setDetails] = useState<{
    indicators: Record<string, HistoricalIndicator>;
    prices: any[];
    statistics: PriceStatistics;
    pageInfo?: PageInfo;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchDetails = async () => {
    if (!ticker) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Verifica se é realmente uma ação brasileira
      const isBrazilian = /^[A-Z]{4}[0-9]$/.test(ticker);
      
      if (!isBrazilian) {
        throw new Error('Ticker não é uma ação brasileira válida');
      }
      
      const [indicators, prices, pageInfo] = await Promise.all([
        stockService.getBrHistoricalInfo(ticker),
        stockService.getBrHistoricalPrices(ticker),
        stockService.getBrPageInfo(ticker)
      ]);
      
      setDetails({
        indicators,
        prices: prices.prices,
        statistics: prices.statistics,
        pageInfo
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
