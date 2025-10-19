// Interface para dados básicos de ações (usado em listas)
export interface StockSimple {
  symbol: string;
  name: string;
  price: number;
  change: number;
  change_percent: number;
  pe?: number;
  roe?: number;
  dy?: number;
  beta?: number;
  risk_level?: string;
  investment_grade?: string;
  // Campos adicionais para compatibilidade com API brasileira
  ativo?: string;
  empresa?: string;
  cotacao?: number;
  p_l?: number;
  dividend_yield?: number;
  roe_value?: number;
}

// Interface para dados completos de ações (usado em detalhes)
export interface StockAPI extends StockSimple {
  market_cap: number;
  volume: number;
  avg_volume: number;
  high_52w: number;
  low_52w: number;
  pb?: number;
  ps?: number;
  peg?: number;
  roa?: number;
  roic?: number;
  net_margin?: number;
  gross_margin?: number;
  ebit_margin?: number;
  dividend_payout?: number;
  dividend_growth?: number;
  revenue_growth?: number;
  profit_growth?: number;
  debt_to_equity?: number;
  current_ratio?: number;
  quick_ratio?: number;
  asset_turnover?: number;
  inventory_turnover?: number;
  sector?: string;
  subsector?: string;
  segment?: string;
  employees?: number;
  founded?: number;
  volatility?: number;
  insights: Insight[];
  historical_prices?: HistoricalPrices;
  historical_indicators?: Record<string, IndicatorData>;
}

// Alias para compatibilidade com código existente
export type StockData = StockAPI;

export interface Insight {
  type: 'positive' | 'negative' | 'neutral' | 'warning';
  title: string;
  description: string;
  value?: number;
  benchmark?: number;
}

export interface SearchResult {
  stocks: StockSimple[];
  total: number;
}

export interface InsightResponse {
  symbol: string;
  insights_generated: number;
  insights: Insight[];
}

export interface HistoricalPrices {
  current: number;
  min_52w: number;
  max_52w: number;
  variation: string;
  total_records: number;
}

export interface IndicatorData {
  currentValue?: number;
  avgValue?: number;
  series: any[];
  // Campos adicionais para compatibilidade com nova API
  current_value?: number;
  avg_value?: number;
  historical_values?: any[];
}

// Novos tipos para a API integrada
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface BrStockData {
  ativo: string;
  empresa: string;
  cotacao: number;
  p_l?: number;
  dividend_yield?: number;
  roe?: number;
  beta?: number;
  risk_level?: string;
  investment_grade?: string;
}

export interface UsaStockData {
  ativo: string;
  empresa: string;
  cotacao: number;
  p_l?: number;
  dividend_yield?: number;
  roe?: number;
  beta?: number;
  risk_level?: string;
  investment_grade?: string;
}

export interface HistoricalIndicator {
  current_value?: number;
  avg_value?: number;
  historical_values?: any[];
  min_value?: number;
  max_value?: number;
  series?: any[];
}

export interface PriceStatistics {
  current_price: number;
  variation: string;
  min_price: number;
  max_price: number;
  avg_price?: number;
}

export interface PageInfo {
  empresa?: string;
  setor?: string;
  subsetor?: string;
  segmento?: string;
  valor_atual?: number;
  [key: string]: any;
}

export interface BrStocksResponse {
  count: number;
  stocks: BrStockData[];
}

export interface UsaStocksResponse {
  count: number;
  stocks: UsaStockData[];
}

export interface HistoricalInfoResponse {
  indicator_count: number;
  indicators: Record<string, HistoricalIndicator>;
}

export interface HistoricalPricesResponse {
  count: number;
  prices: any[];
  statistics: PriceStatistics;
}

export interface PageInfoResponse {
  field_count: number;
  page_info: PageInfo;
}
