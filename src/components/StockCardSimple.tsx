import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { StockSimple } from '../types/stock';

interface StockCardSimpleProps {
  stock: StockSimple;
  onClick?: (stock: StockSimple) => void;
}

const StockCardSimple: React.FC<StockCardSimpleProps> = ({ stock, onClick }) => {
  const formatCurrency = (value: number | null | undefined) => {
    if (value === null || value === undefined) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatPercentage = (value: number | null | undefined) => {
    if (value === null || value === undefined) return '+0,00%';
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const formatNumber = (value: number | null | undefined, decimals: number = 2) => {
    if (value === null || value === undefined) return '0,00';
    return value.toFixed(decimals);
  };

  const getChangeColor = (change: number | null | undefined) => {
    if (change === null || change === undefined) return 'text-gray-600';
    return change >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getRiskColor = (riskLevel: string | undefined) => {
    if (!riskLevel) return 'bg-gray-100 text-gray-800';
    switch (riskLevel.toLowerCase()) {
      case 'baixo': return 'bg-green-100 text-green-800';
      case 'médio': return 'bg-yellow-100 text-yellow-800';
      case 'alto': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isPositive = (stock.change ?? 0) >= 0;

  return (
    <div 
      className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
      onClick={() => onClick?.(stock)}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-lg">{stock.symbol}</h3>
          <p className="text-sm text-gray-600 truncate">{stock.name}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs ${getRiskColor(stock.risk_level)}`}>
          {stock.risk_level || 'N/A'}
        </span>
      </div>
      
      <div className="mb-3">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">{formatCurrency(stock.price)}</span>
          <span className={`text-sm font-medium ${getChangeColor(stock.change)}`}>
            {isPositive ? (
              <TrendingUp className="h-4 w-4 inline mr-1" />
            ) : (
              <TrendingDown className="h-4 w-4 inline mr-1" />
            )}
            {formatPercentage(stock.change_percent)}
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">P/L:</span>
          <span className="font-medium">{formatNumber(stock.pe)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">ROE:</span>
          <span className="font-medium">{formatNumber(stock.roe)}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">DY:</span>
          <span className="font-medium">{formatNumber(stock.dy)}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Beta:</span>
          <span className="font-medium">{formatNumber(stock.beta)}</span>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">Nota:</span>
          <span className="text-sm font-bold text-blue-600">{stock.investment_grade || 'N/A'}</span>
        </div>
      </div>
    </div>
  );
};

export default StockCardSimple;



