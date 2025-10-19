import React from 'react';
import { StockData, HistoricalIndicator } from '../types/stock';

interface IndicatorsPanelProps {
  stock: StockData;
  indicators?: Record<string, HistoricalIndicator>;
}

const IndicatorsPanel: React.FC<IndicatorsPanelProps> = ({ stock, indicators: historicalIndicators }) => {
  // Função para obter valor dos indicadores históricos ou fallback para stock
  const getValue = (historicalKey: string, stockKey: keyof StockData): number | null | undefined => {
    if (historicalIndicators && historicalIndicators[historicalKey]) {
      return historicalIndicators[historicalKey].current_value;
    }
    const stockValue = stock[stockKey];
    return typeof stockValue === 'number' ? stockValue : null;
  };

  const indicators = [
    {
      category: 'Avaliação',
      items: [
        { label: 'P/L', value: getValue('p_l', 'pe'), format: 'number' },
        { label: 'P/B', value: getValue('p_vp', 'pb'), format: 'number' },
        { label: 'P/S', value: getValue('p_sr', 'ps'), format: 'number' },
        { label: 'PEG', value: getValue('peg_ratio', 'peg'), format: 'number' },
      ]
    },
    {
      category: 'Rentabilidade',
      items: [
        { label: 'ROE', value: getValue('roe', 'roe'), format: 'percentage' },
        { label: 'ROA', value: getValue('roa', 'roa'), format: 'percentage' },
        { label: 'ROIC', value: getValue('roic', 'roic'), format: 'percentage' },
        { label: 'Margem Líquida', value: getValue('margemliquida', 'net_margin'), format: 'percentage' },
      ]
    },
    {
      category: 'Dividendos',
      items: [
        { label: 'DY', value: getValue('dy', 'dy'), format: 'percentage' },
        { label: 'Payout', value: getValue('payout', 'dividend_payout'), format: 'percentage' },
        { label: 'Crescimento DY', value: getValue('dy_crescimento', 'dividend_growth'), format: 'percentage' },
      ]
    },
    {
      category: 'Crescimento',
      items: [
        { label: 'Crescimento Receita', value: getValue('receitas_cagr5', 'revenue_growth'), format: 'percentage' },
        { label: 'Crescimento Lucro', value: getValue('lucros_cagr5', 'profit_growth'), format: 'percentage' },
      ]
    },
    {
      category: 'Endividamento',
      items: [
        { label: 'D/E', value: getValue('dividaliquida_patrimonioliquido', 'debt_to_equity'), format: 'number' },
        { label: 'Liquidez Corrente', value: getValue('liquidezcorrente', 'current_ratio'), format: 'number' },
        { label: 'Liquidez Seca', value: getValue('liquidezseca', 'quick_ratio'), format: 'number' },
      ]
    },
    {
      category: 'Risco',
      items: [
        { label: 'Beta', value: getValue('beta', 'beta'), format: 'number' },
        { label: 'Volatilidade', value: getValue('volatilidade', 'volatility'), format: 'percentage' },
      ]
    }
  ];
  
  const formatValue = (value: number | null | undefined, format: string) => {
    if (value === null || value === undefined) return 'N/A';
    
    switch (format) {
      case 'percentage':
        return `${value.toFixed(2)}%`;
      case 'number':
        return value.toFixed(2);
      default:
        return value.toString();
    }
  };
  
  return (
    <div className="indicators-panel">
      <h3 className="text-lg font-semibold mb-4">📊 Indicadores Financeiros</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {indicators.map((category, categoryIndex) => (
          <div key={categoryIndex} className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3">{category.category}</h4>
            <div className="space-y-2">
              {category.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{item.label}:</span>
                  <span className="text-sm font-medium">
                    {formatValue(item.value, item.format)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IndicatorsPanel;



