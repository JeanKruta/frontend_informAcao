import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { StockData, HistoricalIndicator, PageInfo } from '../types/stock';

interface StockDetailsProps {
  stock: StockData | null;
  loading: boolean;
  error: string | null;
  indicators?: Record<string, HistoricalIndicator>;
  pageInfo?: PageInfo;
  smartLoading?: boolean;
  smartError?: string | null;
}

const StockDetails: React.FC<StockDetailsProps> = ({ stock, loading, error, indicators, pageInfo, smartLoading, smartError }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const decodeHtmlEntities = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  };

  const cleanCompanyName = (name: string) => {
    if (!name) return '';
    
    // Decodificar entidades HTML
    let cleanName = decodeHtmlEntities(name);
    
    // Remover partes desnecessárias
    cleanName = cleanName.replace(/ON:.*$/i, ''); // Remove "ON: cotação e indicadores"
    cleanName = cleanName.replace(/PN:.*$/i, ''); // Remove "PN: cotação e indicadores"
    cleanName = cleanName.replace(/UNIT:.*$/i, ''); // Remove "UNIT: cotação e indicadores"
    cleanName = cleanName.replace(/\s*-\s*$/, ''); // Remove hífen final
    
    // Corrigir nomes específicos conhecidos
    cleanName = cleanName.replace(/BANCO BRASIL/i, 'BANCO DO BRASIL');
    cleanName = cleanName.replace(/BANCO ITAU/i, 'BANCO ITAÚ');
    cleanName = cleanName.replace(/BANCO BRADESCO/i, 'BANCO BRADESCO');
    cleanName = cleanName.replace(/PETROBRAS/i, 'PETROBRAS');
    cleanName = cleanName.replace(/VALE/i, 'VALE');
    
    return cleanName.trim();
  };

  const getSectorInfo = (ticker: string) => {
    // Mapeamento de setores baseado no ticker (solução temporária)
    const sectorMap: { [key: string]: { setor: string; subsetor: string } } = {
      'BBAS3': { setor: 'Financeiro', subsetor: 'Bancos' },
      'ITUB4': { setor: 'Financeiro', subsetor: 'Bancos' },
      'BBDC4': { setor: 'Financeiro', subsetor: 'Bancos' },
      'SANB11': { setor: 'Financeiro', subsetor: 'Bancos' },
      'PETR4': { setor: 'Petróleo e Gás', subsetor: 'Exploração e Refino' },
      'PETR3': { setor: 'Petróleo e Gás', subsetor: 'Exploração e Refino' },
      'VALE3': { setor: 'Mineração', subsetor: 'Mineração' },
      'ABEV3': { setor: 'Consumo', subsetor: 'Bebidas' },
      'MGLU3': { setor: 'Consumo', subsetor: 'Varejo' },
      'WEGE3': { setor: 'Industrial', subsetor: 'Máquinas e Equipamentos' },
      'RENT3': { setor: 'Consumo', subsetor: 'Varejo' },
      'B3SA3': { setor: 'Financeiro', subsetor: 'Serviços Financeiros' }
    };

    return sectorMap[ticker] || { setor: 'Não identificado', subsetor: 'Não identificado' };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2 text-gray-600">Carregando dados da ação...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="text-red-600 mr-2">❌</div>
          <div>
            <h3 className="text-red-800 font-semibold">Erro ao carregar dados</h3>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!stock) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📊</div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Selecione uma Ação
        </h2>
        <p className="text-gray-600">
          Escolha uma ação da lista ao lado ou busque por um símbolo específico
        </p>
      </div>
    );
  }

  const isPositive = stock.change >= 0;

  return (
    <div className="space-y-6">
      {/* Header com preço e variação */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">{stock.symbol}</h2>
            <p className="text-blue-100">{cleanCompanyName(stock.name)}</p>
            <div className="mt-2 text-sm text-blue-200">
              {(() => {
                const sectorInfo = getSectorInfo(stock.symbol);
                return `${sectorInfo.setor} • ${sectorInfo.subsetor}`;
              })()}
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{formatCurrency(stock.price)}</div>
            <div className={`flex items-center text-lg ${isPositive ? 'text-green-300' : 'text-red-300'}`}>
              {isPositive ? (
                <TrendingUp className="h-5 w-5 mr-1" />
              ) : (
                <TrendingDown className="h-5 w-5 mr-1" />
              )}
              <span>
                {formatCurrency(stock.change)} ({formatPercentage(stock.change_percent)})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Indicadores principais */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-sm text-gray-600">P/L</div>
          <div className="text-2xl font-bold">
            {smartLoading ? (
              <div className="animate-pulse bg-gray-200 h-8 w-16 rounded"></div>
            ) : indicators?.p_l?.current_value ? 
              indicators.p_l.current_value.toFixed(2) : 
              'N/A'
            }
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-sm text-gray-600">ROE</div>
          <div className="text-2xl font-bold text-green-600">
            {smartLoading ? (
              <div className="animate-pulse bg-gray-200 h-8 w-16 rounded"></div>
            ) : indicators?.roe?.current_value ? 
              `${indicators.roe.current_value.toFixed(2)}%` : 
              'N/A'
            }
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-sm text-gray-600">DY</div>
          <div className="text-2xl font-bold text-blue-600">
            {smartLoading ? (
              <div className="animate-pulse bg-gray-200 h-8 w-16 rounded"></div>
            ) : indicators?.dy?.current_value ? 
              `${indicators.dy.current_value.toFixed(2)}%` : 
              'N/A'
            }
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="text-sm text-gray-600">P/VP</div>
          <div className="text-2xl font-bold text-purple-600">
            {smartLoading ? (
              <div className="animate-pulse bg-gray-200 h-8 w-16 rounded"></div>
            ) : indicators?.p_vp?.current_value ? 
              indicators.p_vp.current_value.toFixed(2) : 
              'N/A'
            }
          </div>
        </div>
      </div>

      {/* Resumo da Análise */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">📊 Resumo da Análise</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-2">Avaliação</div>
            <div className="text-2xl font-bold text-blue-600">
              {indicators?.p_l?.current_value ? 
                (indicators.p_l.current_value < 15 ? 'Subvalorizada' : 
                 indicators.p_l.current_value < 25 ? 'Justa' : 'Sobrevalorizada') : 
                'N/A'
              }
            </div>
            <div className="text-xs text-gray-500 mt-1">
              P/L: {indicators?.p_l?.current_value?.toFixed(1) || 'N/A'}
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-2">Rentabilidade</div>
            <div className="text-2xl font-bold text-green-600">
              {indicators?.roe?.current_value ? 
                (indicators.roe.current_value > 15 ? 'Excelente' : 
                 indicators.roe.current_value > 10 ? 'Boa' : 'Regular') : 
                'N/A'
              }
            </div>
            <div className="text-xs text-gray-500 mt-1">
              ROE: {indicators?.roe?.current_value?.toFixed(1) || 'N/A'}%
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-2">Dividendos</div>
            <div className="text-2xl font-bold text-purple-600">
              {indicators?.dy?.current_value ? 
                (indicators.dy.current_value > 6 ? 'Alto' : 
                 indicators.dy.current_value > 3 ? 'Médio' : 'Baixo') : 
                'N/A'
              }
            </div>
            <div className="text-xs text-gray-500 mt-1">
              DY: {indicators?.dy?.current_value?.toFixed(1) || 'N/A'}%
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default StockDetails;



