import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { HistoricalIndicator } from '../types/stock';

interface HistoricalIndicatorsProps {
  indicators: Record<string, HistoricalIndicator>;
  loading?: boolean;
  error?: string | null;
}

export default function HistoricalIndicators({ indicators, loading, error }: HistoricalIndicatorsProps) {
  // Debug: verificar dados recebidos
  console.log('🔍 HISTORICAL INDICATORS: Dados recebidos:', indicators);
  console.log('🔍 HISTORICAL INDICATORS: Chaves dos indicadores:', Object.keys(indicators));
  console.log('🔍 HISTORICAL INDICATORS: Exemplo de indicador:', indicators[Object.keys(indicators)[0]]);
  
  if (loading) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">📊 Indicadores Históricos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-100 animate-pulse rounded-lg p-4 h-20"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">📊 Indicadores Históricos</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">❌ {error}</p>
        </div>
      </div>
    );
  }

  if (!indicators || Object.keys(indicators).length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">📊 Indicadores Históricos</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600">Nenhum indicador disponível</p>
        </div>
      </div>
    );
  }

  const getTrendIcon = (current?: number, average?: number) => {
    if (!current || !average) return <Minus className="h-4 w-4 text-gray-400" />;
    
    if (current > average) {
      return <TrendingUp className="h-4 w-4 text-green-500" />;
    } else if (current < average) {
      return <TrendingDown className="h-4 w-4 text-red-500" />;
    }
    
    return <Minus className="h-4 w-4 text-gray-400" />;
  };

  const formatValue = (value?: number, type: 'currency' | 'percentage' | 'number' = 'number') => {
    if (value === undefined || value === null) return 'N/A';
    
    switch (type) {
      case 'currency':
        return new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        }).format(value);
      case 'percentage':
        return `${value.toFixed(2)}%`;
      case 'number':
        return value.toFixed(2);
      default:
        return value.toString();
    }
  };

  const getDisplayValue = (indicator: any, valueType: 'currency' | 'percentage' | 'number') => {
    // Priorizar current_value, mas usar min_value se current_value for null
    const value = indicator.current_value !== null ? indicator.current_value : indicator.min_value;
    return formatValue(value, valueType);
  };

  const getValueType = (indicatorName: string): 'currency' | 'percentage' | 'number' => {
    const percentageIndicators = ['dy', 'roe', 'roa', 'roic', 'margem', 'liquidez', 'receitas_cagr', 'lucros_cagr'];
    const currencyIndicators = ['lpa', 'vpa'];
    
    if (percentageIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'percentage';
    }
    
    if (currencyIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'currency';
    }
    
    return 'number';
  };

  const getIndicatorCategory = (indicatorName: string): string => {
    const valuationIndicators = ['p_l', 'p_vp', 'p_ebita', 'p_ebit', 'p_sr', 'p_ativo', 'p_capitlgiro', 'p_ativocirculante', 'ev_ebitda', 'ev_ebit', 'peg_ratio'];
    const profitabilityIndicators = ['lpa', 'vpa', 'margem', 'roe', 'roa', 'roic'];
    const growthIndicators = ['receitas_cagr', 'lucros_cagr'];
    const leverageIndicators = ['dividaliquida', 'patrimonio_ativo', 'passivo_ativo'];
    const liquidityIndicators = ['liquidezcorrente'];
    const dividendIndicators = ['dy'];
    
    if (valuationIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'Valuation';
    }
    if (profitabilityIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'Rentabilidade';
    }
    if (growthIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'Crescimento';
    }
    if (leverageIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'Endividamento';
    }
    if (liquidityIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'Liquidez';
    }
    if (dividendIndicators.some(name => indicatorName.toLowerCase().includes(name))) {
      return 'Dividendos';
    }
    
    return 'Outros';
  };

  const getIndicatorDisplayName = (indicatorName: string): string => {
    const displayNames: { [key: string]: string } = {
      'dy': 'Dividend Yield',
      'p_l': 'P/L',
      'p_vp': 'P/VP',
      'p_ebita': 'P/EBITDA',
      'p_ebit': 'P/EBIT',
      'p_sr': 'P/Receita',
      'p_ativo': 'P/Ativo',
      'p_capitlgiro': 'P/Capital de Giro',
      'p_ativocirculante': 'P/Ativo Circulante',
      'ev_ebitda': 'EV/EBITDA',
      'ev_ebit': 'EV/EBIT',
      'lpa': 'LPA',
      'vpa': 'VPA',
      'peg_ratio': 'PEG',
      'dividaliquida_patrimonioliquido': 'Dívida/Patrimônio',
      'dividaliquida_ebitda': 'Dívida/EBITDA',
      'dividaliquida_ebit': 'Dívida/EBIT',
      'patrimonio_ativo': 'Patrimônio/Ativo',
      'passivo_ativo': 'Passivo/Ativo',
      'liquidezcorrente': 'Liquidez Corrente',
      'margembruta': 'Margem Bruta',
      'margemebitda': 'Margem EBITDA',
      'margemebit': 'Margem EBIT',
      'margemliquida': 'Margem Líquida',
      'roe': 'ROE',
      'roa': 'ROA',
      'roic': 'ROIC',
      'giro_ativos': 'Giro dos Ativos',
      'receitas_cagr5': 'Crescimento Receita (5a)',
      'lucros_cagr5': 'Crescimento Lucro (5a)'
    };
    
    return displayNames[indicatorName] || indicatorName.toUpperCase();
  };

  // Agrupar indicadores por categoria
  const groupedIndicators = Object.entries(indicators).reduce((acc, [name, indicator]) => {
    const category = getIndicatorCategory(name);
    console.log(`🔍 Agrupando ${name} -> ${category}`);
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push([name, indicator]);
    return acc;
  }, {} as { [key: string]: [string, any][] });

  console.log('🔍 HISTORICAL INDICATORS: Indicadores agrupados:', groupedIndicators);

  const categoryOrder = ['Valuation', 'Rentabilidade', 'Dividendos', 'Crescimento', 'Endividamento', 'Liquidez', 'Outros'];
  const categoryIcons = {
    'Valuation': '💰',
    'Rentabilidade': '📈',
    'Dividendos': '💵',
    'Crescimento': '🚀',
    'Endividamento': '⚖️',
    'Liquidez': '💧',
    'Outros': '📊'
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">📊 Indicadores Financeiros</h3>
      
      {categoryOrder.map(category => {
        const categoryIndicators = groupedIndicators[category];
        if (!categoryIndicators || categoryIndicators.length === 0) return null;

        return (
          <div key={category} className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl">{categoryIcons[category as keyof typeof categoryIcons]}</span>
              <h4 className="text-md font-semibold text-gray-800">{category}</h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryIndicators.map(([name, indicator]) => {
                const valueType = getValueType(name);
                const currentValue = indicator.current_value;
                const avgValue = indicator.avg_value;
                const displayName = getIndicatorDisplayName(name);
                
                return (
                  <div key={name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-medium text-gray-900 text-sm">{displayName}</h5>
                      {getTrendIcon(currentValue, avgValue)}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">Atual:</span>
                        <span className="font-semibold text-gray-900 text-sm">
                          {getDisplayValue(indicator, valueType)}
                        </span>
                      </div>
                      
                      {avgValue && (
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-500">Média:</span>
                          <span className="text-xs text-gray-600">
                            {formatValue(avgValue, valueType)}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {currentValue && avgValue && (
                      <div className="mt-3 pt-2 border-t border-gray-100">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-gray-500">vs Média:</span>
                          <span className={`font-medium ${
                            currentValue > avgValue ? 'text-green-600' : 
                            currentValue < avgValue ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {currentValue > avgValue ? '+' : ''}
                            {(((currentValue - avgValue) / avgValue) * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
