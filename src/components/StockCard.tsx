import React from 'react';
import { TrendingUp, TrendingDown, BarChart3, Building2, AlertTriangle } from 'lucide-react';
import { StockData } from '../types/stock';
import Insights from './Insights';
import CompanyInfo from './CompanyInfo';
import MarketAnalysis from './MarketAnalysis';
import GrowthAnalysis from './GrowthAnalysis';
import AdSpace from './AdSpace';

interface StockCardProps {
  stock: StockData;
  onClick?: (stock: StockData) => void;
}

const StockCard: React.FC<StockCardProps> = ({ stock, onClick }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatNumber = (value: number | null, decimals: number = 2) => {
    if (value === null || value === undefined) return 'N/A';
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  };

  const formatPercentage = (value: number | null) => {
    if (value === null || value === undefined) return 'N/A';
    return `${value >= 0 ? '+' : ''}${formatNumber(value, 2)}%`;
  };

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) {
      return `R$ ${(value / 1e12).toFixed(1)}T`;
    } else if (value >= 1e9) {
      return `R$ ${(value / 1e9).toFixed(1)}B`;
    } else if (value >= 1e6) {
      return `R$ ${(value / 1e6).toFixed(1)}M`;
    }
    return formatCurrency(value);
  };

  const isPositive = stock.change >= 0;

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
      onClick={() => onClick?.(stock)}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4" style={{ color: '#000000 !important' }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#000000 !important' }}>{stock.symbol}</h1>
            <p style={{ color: '#000000 !important' }}>{stock.name}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold" style={{ color: '#000000 !important' }}>{formatCurrency(stock.price)}</div>
            <div className="flex items-center space-x-1" style={{ color: isPositive ? '#22c55e' : '#ef4444' }}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span className="text-sm font-semibold">
                {formatPercentage(stock.change_percent)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Company Info */}
      <div className="px-6 py-2 bg-gray-100 border-b">
        <div className="flex items-center space-x-4 text-sm text-gray-700">
          <div className="flex items-center space-x-1">
            <Building2 className="h-4 w-4 text-gray-600" />
            <span className="font-medium">{stock.sector}</span>
          </div>
          <div className="text-gray-500">•</div>
          <div className="font-medium">{stock.subsector}</div>
          <div className="text-gray-500">•</div>
          <div className="font-medium">{stock.segment}</div>
        </div>
      </div>

      {/* Financial Metrics */}
      <div className="px-6 py-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
          <BarChart3 className="h-5 w-5 mr-2" />
          Indicadores Financeiros
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Valuation */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
              Avaliação
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">P/L</span>
                <span className="font-semibold">{formatNumber(stock.pe || null, 1)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">P/VPA</span>
                <span className="font-semibold">{formatNumber(stock.pb || null, 2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Market Cap</span>
                <span className="font-semibold">{formatMarketCap(stock.market_cap)}</span>
              </div>
            </div>
          </div>

          {/* Profitability */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
              Rentabilidade
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">ROE</span>
                <span className="font-semibold">{formatNumber(stock.roe || null, 1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ROA</span>
                <span className="font-semibold">{formatNumber(stock.roa || null, 1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Margem Líquida</span>
                <span className="font-semibold">{formatNumber(stock.net_margin || null, 1)}%</span>
              </div>
            </div>
          </div>

          {/* Dividends & Margins */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
              Dividendos & Margens
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Dividend Yield</span>
                <span className="font-semibold text-green-600">{formatNumber(stock.dy || null, 1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Margem Bruta</span>
                <span className="font-semibold">{formatNumber(stock.gross_margin || null, 1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Margem EBIT</span>
                <span className="font-semibold">{formatNumber(stock.ebit_margin || null, 1)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Análise de Mercado */}
      <div className="px-6 py-4 border-t border-gray-200">
        <MarketAnalysis stock={stock} />
      </div>

      {/* Informações da Empresa */}
      <div className="px-6 py-4 border-t border-gray-200">
        <CompanyInfo stock={stock} />
      </div>

      {/* Análise de Crescimento */}
      <div className="px-6 py-4 border-t border-gray-200">
        <GrowthAnalysis stock={stock} />
      </div>

      {/* Ad Space - Middle Rectangle */}
      <div className="px-6 py-4 border-t border-gray-200">
        <AdSpace size="rectangle" position="middle" />
      </div>

      {/* Insights Automáticos */}
      <div className="px-6 py-4 border-t border-gray-200">
        <Insights insights={stock.insights} />
      </div>

      {/* Compliance Warning */}
      <div className="bg-yellow-50 border-t border-yellow-200 px-6 py-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
          </div>
          <div className="text-sm text-yellow-800">
            <p className="font-semibold">⚠️ Aviso Importante</p>
            <p className="mt-1">
              Esta análise é baseada em dados históricos e indicadores financeiros públicos. 
              <strong> NÃO constitui recomendação de investimento.</strong> 
              Sempre consulte um profissional qualificado antes de tomar decisões de investimento.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockCard;
