import React from 'react';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { StockData } from '../types/stock';

interface MarketAnalysisProps {
  stock: StockData;
}

const MarketAnalysis: React.FC<MarketAnalysisProps> = ({ stock }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('pt-BR').format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const getPricePosition = () => {
    const range = stock.high_52w - stock.low_52w;
    const position = ((stock.price - stock.low_52w) / range) * 100;
    return position;
  };

  const pricePosition = getPricePosition();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
        <BarChart3 className="h-5 w-5 mr-2" />
        Análise de Mercado
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Preço e Variação */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
            Preço e Movimentação
          </h4>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Preço Atual</span>
              <span className="font-semibold text-lg">{formatCurrency(stock.price)}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Variação Hoje</span>
              <div className={`flex items-center space-x-1 ${
                stock.change >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {stock.change >= 0 ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span className="font-semibold">
                  {formatPercentage(stock.change_percent)}
                </span>
              </div>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Máxima 52 semanas</span>
              <span className="font-semibold text-green-600">{formatCurrency(stock.high_52w)}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Mínima 52 semanas</span>
              <span className="font-semibold text-red-600">{formatCurrency(stock.low_52w)}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Posição no Range</span>
              <span className="font-semibold">
                {pricePosition.toFixed(1)}% 
                <span className="text-xs text-gray-500 ml-1">
                  ({pricePosition > 80 ? 'Próximo do topo' : pricePosition < 20 ? 'Próximo da base' : 'Meio do range'})
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Volume e Liquidez */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
            Volume e Liquidez
          </h4>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Volume Hoje</span>
              <span className="font-semibold">{formatNumber(stock.volume)}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Volume Médio</span>
              <span className="font-semibold">{formatNumber(stock.avg_volume)}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Volume vs Média</span>
              <span className={`font-semibold ${
                stock.volume > stock.avg_volume ? 'text-green-600' : 'text-red-600'
              }`}>
                {((stock.volume / stock.avg_volume - 1) * 100).toFixed(1)}%
                <span className="text-xs text-gray-500 ml-1">
                  ({stock.volume > stock.avg_volume ? 'Acima' : 'Abaixo'} da média)
                </span>
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Market Cap</span>
              <span className="font-semibold">
                {stock.market_cap >= 1e12 ? `R$ ${(stock.market_cap / 1e12).toFixed(1)}T` :
                 stock.market_cap >= 1e9 ? `R$ ${(stock.market_cap / 1e9).toFixed(1)}B` :
                 `R$ ${(stock.market_cap / 1e6).toFixed(1)}M`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de Posição no Range */}
      <div className="mt-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Mínima 52s: {formatCurrency(stock.low_52w)}</span>
          <span>Máxima 52s: {formatCurrency(stock.high_52w)}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 relative">
          <div 
            className="bg-primary-600 h-3 rounded-full absolute top-0"
            style={{ width: `${pricePosition}%` }}
          ></div>
          <div 
            className="absolute top-0 w-1 h-3 bg-white border border-gray-400 rounded-full transform -translate-x-1/2"
            style={{ left: `${pricePosition}%` }}
          ></div>
        </div>
        <div className="text-center text-sm text-gray-600 mt-1">
          Preço atual: {formatCurrency(stock.price)} ({pricePosition.toFixed(1)}% do range)
        </div>
      </div>

      {/* Explicação Didática */}
      <div className="mt-6 p-4 bg-green-50 rounded-lg">
        <h4 className="font-semibold text-green-900 mb-2">📊 Como interpretar esses dados?</h4>
        <div className="text-sm text-green-800 space-y-2">
          <p>
            <strong>Posição no Range:</strong> 
            {pricePosition > 80 && ' A ação está próxima da máxima histórica. Cuidado com possíveis correções.'}
            {pricePosition < 20 && ' A ação está próxima da mínima histórica. Pode ser uma oportunidade de compra.'}
            {pricePosition >= 20 && pricePosition <= 80 && ' A ação está em uma posição intermediária, sem sinais claros.'}
          </p>
          <p>
            <strong>Volume:</strong> 
            {stock.volume > stock.avg_volume ? ' Volume alto indica interesse do mercado. Pode ser sinal de movimento importante.' : ' Volume baixo indica pouco interesse. Movimentos podem ser menos confiáveis.'}
          </p>
          <p>
            <strong>Market Cap:</strong> 
            {stock.market_cap > 50e9 && ' Empresa de grande porte, mais estável e líquida.'}
            {stock.market_cap < 10e9 && ' Empresa de pequeno/médio porte, mais volátil mas com potencial de crescimento.'}
            {stock.market_cap >= 10e9 && stock.market_cap <= 50e9 && ' Empresa de médio porte, equilíbrio entre estabilidade e crescimento.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketAnalysis;
