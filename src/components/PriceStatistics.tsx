import React from 'react';
import { TrendingUp, TrendingDown, Minus, DollarSign, BarChart3 } from 'lucide-react';
import { PriceStatistics as PriceStatisticsType } from '../types/stock';

interface PriceStatisticsProps {
  statistics: PriceStatisticsType;
  loading?: boolean;
  error?: string | null;
  currency?: 'BRL' | 'USD';
}

export default function PriceStatistics({ 
  statistics, 
  loading, 
  error, 
  currency = 'BRL' 
}: PriceStatisticsProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">📈 Estatísticas de Preços</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-100 animate-pulse rounded-lg p-4 h-24"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">📈 Estatísticas de Preços</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">❌ {error}</p>
        </div>
      </div>
    );
  }

  if (!statistics) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">📈 Estatísticas de Preços</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600">Nenhuma estatística disponível</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency
    }).format(value);
  };

  const getVariationIcon = (variation: string) => {
    if (variation.includes('+') || variation.includes('positiva')) {
      return <TrendingUp className="h-4 w-4 text-green-500" />;
    } else if (variation.includes('-') || variation.includes('negativa')) {
      return <TrendingDown className="h-4 w-4 text-red-500" />;
    }
    return <Minus className="h-4 w-4 text-gray-400" />;
  };

  const getVariationColor = (variation: string) => {
    if (variation.includes('+') || variation.includes('positiva')) {
      return 'text-green-600';
    } else if (variation.includes('-') || variation.includes('negativa')) {
      return 'text-red-600';
    }
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">📈 Análise de Preços</h3>
      
      {/* Preço Principal */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <DollarSign className="h-6 w-6 text-blue-600" />
            <h4 className="text-lg font-semibold text-gray-900">Preço Atual</h4>
          </div>
          {getVariationIcon(statistics.variation)}
        </div>
        <div className="flex items-baseline space-x-4">
          <p className="text-3xl font-bold text-gray-900">
            {formatCurrency(statistics.current_price)}
          </p>
          <p className={`text-lg font-semibold ${getVariationColor(statistics.variation)}`}>
            {statistics.variation}
          </p>
        </div>
      </div>

      {/* Faixa de 52 semanas */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h4 className="text-md font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <BarChart3 className="h-5 w-5 text-gray-600" />
          <span>Faixa de 52 Semanas</span>
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mínimo */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-600">Mínimo</span>
            </div>
            <p className="text-2xl font-bold text-red-600">
              {formatCurrency(statistics.min_price)}
            </p>
          </div>

          {/* Máximo */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-600">Máximo</span>
            </div>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(statistics.max_price)}
            </p>
          </div>
        </div>

        {/* Barra de progresso visual */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Mín: {formatCurrency(statistics.min_price)}</span>
            <span>Máx: {formatCurrency(statistics.max_price)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-2 rounded-full"
              style={{
                width: `${((statistics.current_price - statistics.min_price) / (statistics.max_price - statistics.min_price)) * 100}%`
              }}
            ></div>
          </div>
          <div className="text-center mt-2">
            <span className="text-xs text-gray-500">
              Posição atual: {(((statistics.current_price - statistics.min_price) / (statistics.max_price - statistics.min_price)) * 100).toFixed(1)}% da faixa
            </span>
          </div>
        </div>
      </div>

      {/* Informações adicionais */}
      {statistics.avg_price && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Preço Médio (52s):</span>
            <span className="text-sm font-semibold text-gray-900">
              {formatCurrency(statistics.avg_price)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
