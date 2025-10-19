import React from 'react';
import { TrendingUp, Flag } from 'lucide-react';
import { StockSimple } from '../types/stock';
import { detectTickerType } from '../utils/errorHandler';

interface PopularStocksProps {
  stocks: StockSimple[];
  loading?: boolean;
  error?: string | null;
  onStockSelect: (stock: StockSimple) => void;
}

export default function PopularStocks({ stocks, loading, error, onStockSelect }: PopularStocksProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">⭐ Ações Populares</h2>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-100 animate-pulse rounded-lg p-3 h-16"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">⭐ Ações Populares</h2>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">❌ {error}</p>
        </div>
      </div>
    );
  }

  if (!stocks || stocks.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">⭐ Ações Populares</h2>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600">Nenhuma ação disponível</p>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number, symbol: string) => {
    if (!symbol) return 'N/A';
    const tickerType = detectTickerType(symbol);
    const currency = tickerType === 'br' ? 'BRL' : 'USD';
    
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency
    }).format(price);
  };

  const getCountryFlag = (symbol: string) => {
    if (!symbol) return '🌍';
    const tickerType = detectTickerType(symbol);
    return tickerType === 'br' ? '🇧🇷' : '🇺🇸';
  };

  const getCountryName = (symbol: string) => {
    if (!symbol) return 'N/A';
    const tickerType = detectTickerType(symbol);
    return tickerType === 'br' ? 'Brasil' : 'EUA';
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">⭐ Ações Populares</h2>
      <div className="space-y-2">
        {stocks.slice(0, 10).map((stock) => {
          const symbol = stock.symbol || stock.ativo || '';
          const name = stock.name || stock.empresa || '';
          const price = stock.price || stock.cotacao || 0;
          const change = stock.change || 0;
          const changePercent = stock.change_percent || 0;
          
          return (
            <div
              key={symbol}
              onClick={() => onStockSelect(stock)}
              className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md hover:border-blue-300 cursor-pointer transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <span className="text-lg">{getCountryFlag(symbol)}</span>
                    <Flag className="h-3 w-3 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{symbol}</h3>
                    <p className="text-xs text-gray-500 truncate max-w-32">{name}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-sm">
                    {formatPrice(price, symbol)}
                  </p>
                  <div className="flex items-center space-x-1">
                    {change >= 0 ? (
                      <TrendingUp className="h-3 w-3 text-green-500" />
                    ) : (
                      <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
                    )}
                    <span className={`text-xs font-medium ${
                      change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {change >= 0 ? '+' : ''}{changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>{getCountryName(symbol)}</span>
                {stock.pe && (
                  <span>P/L: {stock.pe.toFixed(1)}</span>
                )}
                {stock.dy && (
                  <span>DY: {stock.dy.toFixed(2)}%</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {stocks.length > 10 && (
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Mostrando 10 de {stocks.length} ações
          </p>
        </div>
      )}
    </div>
  );
}
