import { useState, useEffect } from 'react';
import { stockService } from '../services/stockService';
import { HistoricalIndicator, PriceStatistics, PageInfo } from '../types/stock';
import { detectTickerType } from '../utils/errorHandler';

export function useSmartStock(ticker: string | null) {
  const [details, setDetails] = useState<{
    indicators: Record<string, HistoricalIndicator>;
    prices: any[];
    statistics: PriceStatistics;
    pageInfo?: PageInfo;
    tickerType: 'br' | 'usa' | 'unknown';
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchDetails = async () => {
    if (!ticker) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Detecta o tipo de ticker usando a função centralizada
      const tickerType = detectTickerType(ticker);
      
      if (tickerType === 'unknown') {
        throw new Error('Formato de ticker inválido');
      }
      
      console.log(`🔍 USESMARTSTOCK: Detectado ticker ${ticker} como ${tickerType}`);
      console.log(`🔍 USESMARTSTOCK: Ticker original: "${ticker}"`);
      console.log(`🔍 USESMARTSTOCK: Ticker uppercase: "${ticker.toUpperCase()}"`);
      
      if (tickerType === 'br') {
        // Ação brasileira
        const [indicators, prices, pageInfo] = await Promise.all([
          stockService.getBrHistoricalInfo(ticker),
          stockService.getBrHistoricalPrices(ticker),
          stockService.getBrPageInfo(ticker)
        ]);
        
        console.log('🔍 USESMARTSTOCK: Dados recebidos para', ticker);
        console.log('📊 Indicadores:', indicators);
        console.log('💰 Preços:', prices);
        console.log('📄 PageInfo:', pageInfo);
        
        setDetails({
          indicators,
          prices: prices.prices,
          statistics: prices.statistics,
          pageInfo,
          tickerType
        });
      } else if (tickerType === 'usa') {
        // Ação americana
        const [indicators, prices] = await Promise.all([
          stockService.getUsaHistoricalInfo(ticker),
          stockService.getUsaHistoricalPrices(ticker)
        ]);
        
        setDetails({
          indicators,
          prices: prices.prices,
          statistics: prices.statistics,
          tickerType
        });
      }
    } catch (err) {
      console.error(`❌ Erro ao buscar detalhes de ${ticker}:`, err);
      setError(err instanceof Error ? err.message : 'Erro ao buscar detalhes da ação');
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchDetails();
  }, [ticker]); // eslint-disable-line react-hooks/exhaustive-deps
  
  return { details, loading, error, refetch: fetchDetails };
}
