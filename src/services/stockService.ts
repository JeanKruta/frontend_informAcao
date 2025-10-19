import { StockData, SearchResult, StockSimple } from '../types/stock';
import { apiRequest, API_BASE_URL } from './api';
import { apiCache } from '../utils/errorHandler';

export const stockService = {
  // Ações Brasileiras
  async getBrStocks(): Promise<StockSimple[]> {
    const cacheKey = 'br-stocks';
    const cached = apiCache.get(cacheKey);
    
    if (cached) {
      console.log('🇧🇷 Usando cache para ações brasileiras');
      return cached;
    }
    
    try {
      console.log('🇧🇷 Buscando ações brasileiras...');
      const data = await apiRequest('/api/stocks');
      
      if (data.success) {
        console.log(`${data.data.count} ações brasileiras encontradas`);
        const stocks = data.data.stocks;
        apiCache.set(cacheKey, stocks);
        return stocks;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error('❌ Erro ao buscar ações brasileiras:', error);
      return [];
    }
  },

  async getBrHistoricalInfo(ticker: string) {
    const cacheKey = `br-historical-info-${ticker}`;
    const cached = apiCache.get(cacheKey);
    
    if (cached) {
      console.log(`📊 Usando cache para informações históricas de ${ticker}`);
      return cached;
    }
    
    try {
      console.log(`📊 Buscando informações históricas de ${ticker}...`);
      const data = await apiRequest(`/api/stocks/${ticker}/historical-info`);
      
      if (data.success) {
        console.log(`${data.data.indicator_count} indicadores encontrados`);
        const indicators = data.data.indicators;
        apiCache.set(cacheKey, indicators);
        return indicators;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(`❌ Erro ao buscar informações históricas de ${ticker}:`, error);
      return {};
    }
  },

  async getBrHistoricalPrices(ticker: string) {
    try {
      console.log(`📈 Buscando preços históricos de ${ticker}...`);
      const data = await apiRequest(`/api/stocks/${ticker}/historical-prices`);
      
      if (data.success) {
        console.log(`${data.data.count} preços encontrados`);
        return {
          prices: data.data.prices,
          statistics: data.data.statistics
        };
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(`❌ Erro ao buscar preços históricos de ${ticker}:`, error);
      return { prices: [], statistics: {} };
    }
  },

  async getBrPageInfo(ticker: string) {
    try {
      console.log(`📄 Buscando informações da página de ${ticker}...`);
      const data = await apiRequest(`/api/stocks/${ticker}/page-info`);
      
      if (data.success) {
        console.log(`${data.data.field_count} campos encontrados`);
        return data.data.page_info;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(`❌ Erro ao buscar informações da página de ${ticker}:`, error);
      return {};
    }
  },

  // Ações Americanas
  async getUsaStocks(): Promise<StockSimple[]> {
    const cacheKey = 'usa-stocks';
    const cached = apiCache.get(cacheKey);
    
    if (cached) {
      console.log('🇺🇸 Usando cache para ações americanas');
      return cached;
    }
    
    try {
      console.log('🇺🇸 Buscando ações americanas...');
      const data = await apiRequest('/api/stocks-usa');
      
      if (data.success) {
        console.log(`${data.data.count} ações americanas encontradas`);
        const stocks = data.data.stocks;
        apiCache.set(cacheKey, stocks);
        return stocks;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error('❌ Erro ao buscar ações americanas:', error);
      return [];
    }
  },

  async getUsaHistoricalInfo(ticker: string) {
    try {
      console.log(`📊 Buscando informações históricas de ${ticker} (USA)...`);
      const data = await apiRequest(`/api/stocks-usa/${ticker}/historical-info`);
      
      if (data.success) {
        console.log(`${data.data.indicator_count} indicadores encontrados`);
        return data.data.indicators;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(`❌ Erro ao buscar informações históricas de ${ticker} (USA):`, error);
      return {};
    }
  },

  async getUsaHistoricalPrices(ticker: string) {
    try {
      console.log(`📈 Buscando preços históricos de ${ticker} (USA)...`);
      const data = await apiRequest(`/api/stocks-usa/${ticker}/historical-prices`);
      
      if (data.success) {
        console.log(`${data.data.count} preços encontrados`);
        return {
          prices: data.data.prices,
          statistics: data.data.statistics
        };
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(`❌ Erro ao buscar preços históricos de ${ticker} (USA):`, error);
      return { prices: [], statistics: {} };
    }
  },

  // Função para buscar dados de qualquer ação baseada no tipo de ticker
  async fetchStockData(ticker: string, dataType: string) {
    const isBrazilian = /^[A-Z]{4}[0-9]$/.test(ticker);
    const baseUrl = isBrazilian ? '/api/stocks' : '/api/stocks-usa';
    
    try {
      console.log(`🔍 Buscando ${dataType} para ${ticker} (${isBrazilian ? 'BR' : 'USA'})`);
      const response = await fetch(`${API_BASE_URL}${baseUrl}/${ticker}/${dataType}`);
      
      if (response.ok) {
        const data = await response.json();
        console.log(`✅ ${dataType} de ${ticker} recuperado com sucesso`);
        return data;
      } else {
        throw new Error(`Erro ${response.status}: Ação não encontrada`);
      }
    } catch (error) {
      console.error(`❌ Erro ao buscar ${dataType} de ${ticker}:`, error);
      throw error;
    }
  },

  // Métodos de compatibilidade (mantidos para não quebrar código existente)
  async getStockData(symbol: string): Promise<StockData> {
    try {
      console.log(`🔍 STOCKSERVICE: getStockData chamado com: ${symbol}`);
      
      const isBrazilian = /^[A-Z]{4}[0-9]$/.test(symbol);
      
      if (isBrazilian) {
        // Ação brasileira - usa rotas /api/stocks/
        try {
          const [indicators, prices, pageInfo] = await Promise.all([
            this.getBrHistoricalInfo(symbol),
            this.getBrHistoricalPrices(symbol),
            this.getBrPageInfo(symbol)
          ]);
          
          return {
            symbol,
            name: pageInfo.empresa || symbol,
            price: prices.statistics?.current_price || 0,
            change: 0,
            change_percent: 0,
            market_cap: 0,
            volume: 0,
            avg_volume: 0,
            high_52w: prices.statistics?.max_price || 0,
            low_52w: prices.statistics?.min_price || 0,
            sector: pageInfo.setor,
            subsector: pageInfo.subsetor,
            insights: [],
            historical_prices: prices.statistics,
            historical_indicators: indicators
          };
        } catch (brError) {
          console.error(`❌ Erro ao buscar dados brasileiros de ${symbol}:`, brError);
          throw new Error(`Ação brasileira ${symbol} não encontrada`);
        }
      } else {
        // Ação americana - usa rotas /api/stocks-usa/
        try {
          const [indicators, prices] = await Promise.all([
            this.getUsaHistoricalInfo(symbol),
            this.getUsaHistoricalPrices(symbol)
          ]);
          
          return {
            symbol,
            name: symbol,
            price: prices.statistics?.current_price || 0,
            change: 0,
            change_percent: 0,
            market_cap: 0,
            volume: 0,
            avg_volume: 0,
            high_52w: prices.statistics?.max_price || 0,
            low_52w: prices.statistics?.min_price || 0,
            insights: [],
            historical_prices: prices.statistics,
            historical_indicators: indicators
          };
        } catch (usaError) {
          console.error(`❌ Erro ao buscar dados americanos de ${symbol}:`, usaError);
          throw new Error(`Ação americana ${symbol} não encontrada`);
        }
      }
    } catch (error) {
      console.error(`❌ STOCKSERVICE: Erro:`, error);
      throw new Error(`Ação ${symbol} não encontrada`);
    }
  },

  async getPopularStocks(): Promise<StockSimple[]> {
    try {
      console.log('🔄 Buscando ações populares...');
      const [brStocks, usaStocks] = await Promise.all([
        this.getBrStocks(),
        this.getUsaStocks()
      ]);
      
      // Combina e limita a 20 ações mais populares
      const allStocks = [...brStocks, ...usaStocks];
      console.log(`✅ ${allStocks.length} ações populares recebidas`);
      return allStocks.slice(0, 20);
    } catch (error) {
      console.error('❌ Erro ao buscar ações populares:', error);
      throw error;
    }
  },

  async searchStocks(query: string): Promise<SearchResult> {
    try {
      console.log(`🔍 stockService.searchStocks chamado com: ${query}`);
      const [brStocks, usaStocks] = await Promise.all([
        this.getBrStocks(),
        this.getUsaStocks()
      ]);
      
      const allStocks = [...brStocks, ...usaStocks];
      const filteredStocks = allStocks.filter(stock => 
        stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
        stock.name.toLowerCase().includes(query.toLowerCase())
      );
      
      console.log(`✅ ${filteredStocks.length} ações encontradas`);
      return {
        stocks: filteredStocks,
        total: filteredStocks.length
      };
    } catch (error) {
      console.error('❌ Erro no stockService.searchStocks:', error);
      throw error;
    }
  },

  async generateInsights(symbol: string) {
    try {
      console.log(`🧠 Gerando insights para: ${symbol}`);
      const data = await apiRequest(`/api/stocks/${symbol}/generate-insights`, {
        method: 'POST'
      });
      
      console.log(`✅ ${data.insights_generated} insights gerados`);
      return data;
    } catch (error) {
      console.error('❌ Erro ao gerar insights:', error);
      throw error;
    }
  },

  async healthCheck() {
    try {
      console.log('🏥 Verificando saúde da API...');
      const data = await apiRequest('/health');
      console.log('✅ API está funcionando:', data);
      return data;
    } catch (error) {
      console.error('❌ API não está disponível:', error);
      throw error;
    }
  }
};