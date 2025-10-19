import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';
import { StockData } from '../types/stock';

interface GrowthAnalysisProps {
  stock: StockData;
}

const GrowthAnalysis: React.FC<GrowthAnalysisProps> = ({ stock }) => {
  const formatPercentage = (value: number | null) => {
    if (value === null || value === undefined) return 'N/A';
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  const getGrowthIcon = (value: number | null) => {
    if (value === null || value === undefined) return <AlertTriangle className="h-4 w-4 text-gray-400" />;
    if (value > 10) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (value < 0) return <TrendingDown className="h-4 w-4 text-red-600" />;
    return <TrendingUp className="h-4 w-4 text-yellow-600" />;
  };

  const getGrowthColor = (value: number | null) => {
    if (value === null || value === undefined) return 'text-gray-500';
    if (value > 10) return 'text-green-600';
    if (value < 0) return 'text-red-600';
    return 'text-yellow-600';
  };

  const getDebtLevel = (ratio: number | null) => {
    if (ratio === null || ratio === undefined) return { level: 'N/A', color: 'text-gray-500', icon: AlertTriangle };
    if (ratio < 0.5) return { level: 'Baixo', color: 'text-green-600', icon: CheckCircle };
    if (ratio < 1.0) return { level: 'Moderado', color: 'text-yellow-600', icon: AlertTriangle };
    return { level: 'Alto', color: 'text-red-600', icon: AlertTriangle };
  };

  const debtInfo = getDebtLevel(stock.debt_to_equity || null);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
        <TrendingUp className="h-5 w-5 mr-2" />
        Crescimento e Endividamento
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Crescimento */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
            Crescimento da Empresa
          </h4>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Crescimento da Receita</span>
              <div className="flex items-center space-x-2">
                {getGrowthIcon(stock.revenue_growth || null)}
                <span className={`font-semibold ${getGrowthColor(stock.revenue_growth || null)}`}>
                  {formatPercentage(stock.revenue_growth || null)}
                </span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Crescimento do Lucro</span>
              <div className="flex items-center space-x-2">
                {getGrowthIcon(stock.profit_growth || null)}
                <span className={`font-semibold ${getGrowthColor(stock.profit_growth || null)}`}>
                  {formatPercentage(stock.profit_growth || null)}
                </span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Crescimento dos Dividendos</span>
              <div className="flex items-center space-x-2">
                {getGrowthIcon(stock.dividend_growth || null)}
                <span className={`font-semibold ${getGrowthColor(stock.dividend_growth || null)}`}>
                  {formatPercentage(stock.dividend_growth || null)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Endividamento */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">
            Saúde Financeira
          </h4>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Dívida/Patrimônio</span>
              <div className="flex items-center space-x-2">
                <debtInfo.icon className={`h-4 w-4 ${debtInfo.color}`} />
                <span className={`font-semibold ${debtInfo.color}`}>
                  {stock.debt_to_equity ? stock.debt_to_equity.toFixed(1) : 'N/A'} ({debtInfo.level})
                </span>
              </div>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Liquidez Corrente</span>
              <span className={`font-semibold ${
                stock.current_ratio && stock.current_ratio > 2 ? 'text-green-600' : 
                stock.current_ratio && stock.current_ratio > 1 ? 'text-yellow-600' : 
                stock.current_ratio ? 'text-red-600' : 'text-gray-500'
              }`}>
                {stock.current_ratio ? stock.current_ratio.toFixed(1) : 'N/A'}
                <span className="text-xs text-gray-500 ml-1">
                  ({stock.current_ratio && stock.current_ratio > 2 ? 'Excelente' : 
                    stock.current_ratio && stock.current_ratio > 1 ? 'Adequado' : 
                    stock.current_ratio ? 'Preocupante' : 'N/A'})
                </span>
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Liquidez Seca</span>
              <span className={`font-semibold ${
                stock.quick_ratio && stock.quick_ratio > 1 ? 'text-green-600' : 
                stock.quick_ratio ? 'text-red-600' : 'text-gray-500'
              }`}>
                {stock.quick_ratio ? stock.quick_ratio.toFixed(1) : 'N/A'}
                <span className="text-xs text-gray-500 ml-1">
                  ({stock.quick_ratio && stock.quick_ratio > 1 ? 'Boa' : 
                    stock.quick_ratio ? 'Baixa' : 'N/A'})
                </span>
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Payout Ratio</span>
              <span className={`font-semibold ${
                stock.dividend_payout && stock.dividend_payout > 80 ? 'text-red-600' : 
                stock.dividend_payout && stock.dividend_payout > 50 ? 'text-yellow-600' : 
                stock.dividend_payout ? 'text-green-600' : 'text-gray-500'
              }`}>
                {formatPercentage(stock.dividend_payout || null)}
                <span className="text-xs text-gray-500 ml-1">
                  ({stock.dividend_payout && stock.dividend_payout > 80 ? 'Alto' : 
                    stock.dividend_payout && stock.dividend_payout > 50 ? 'Moderado' : 
                    stock.dividend_payout ? 'Baixo' : 'N/A'})
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Explicação Didática */}
      <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
        <h4 className="font-semibold text-yellow-900 mb-2">💡 O que esses números significam?</h4>
        <div className="text-sm text-yellow-800 space-y-2">
          <p>
            <strong>Crescimento da Receita:</strong> 
            {stock.revenue_growth && stock.revenue_growth > 10 && ' Excelente! A empresa está vendendo muito mais que antes.'}
            {stock.revenue_growth && stock.revenue_growth > 0 && stock.revenue_growth <= 10 && ' Bom crescimento, empresa em expansão.'}
            {stock.revenue_growth && stock.revenue_growth < 0 && ' Cuidado! A empresa está vendendo menos que antes.'}
            {!stock.revenue_growth && ' Dados não disponíveis.'}
          </p>
          <p>
            <strong>Dívida/Patrimônio:</strong> 
            {stock.debt_to_equity && stock.debt_to_equity < 0.5 && ' Baixo endividamento. Empresa conservadora e segura.'}
            {stock.debt_to_equity && stock.debt_to_equity >= 0.5 && stock.debt_to_equity < 1.0 && ' Endividamento moderado. Empresa equilibrada.'}
            {stock.debt_to_equity && stock.debt_to_equity >= 1.0 && ' Alto endividamento. Maior risco, mas pode gerar mais retorno.'}
            {!stock.debt_to_equity && ' Dados não disponíveis.'}
          </p>
          <p>
            <strong>Liquidez Corrente:</strong> 
            {stock.current_ratio && stock.current_ratio > 2 && ' Excelente! A empresa tem dinheiro suficiente para pagar suas dívidas.'}
            {stock.current_ratio && stock.current_ratio > 1 && stock.current_ratio <= 2 && ' Adequado. Empresa consegue pagar suas contas.'}
            {stock.current_ratio && stock.current_ratio <= 1 && ' Preocupante! A empresa pode ter dificuldades para pagar suas dívidas.'}
            {!stock.current_ratio && ' Dados não disponíveis.'}
          </p>
          <p>
            <strong>Payout Ratio:</strong> 
            {stock.dividend_payout && stock.dividend_payout < 50 && ' Baixo. A empresa reinveste mais dinheiro no negócio.'}
            {stock.dividend_payout && stock.dividend_payout >= 50 && stock.dividend_payout <= 80 && ' Moderado. Equilíbrio entre dividendos e reinvestimento.'}
            {stock.dividend_payout && stock.dividend_payout > 80 && ' Alto. A empresa paga quase todo o lucro em dividendos. Cuidado com a sustentabilidade!'}
            {!stock.dividend_payout && ' Dados não disponíveis.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default GrowthAnalysis;
