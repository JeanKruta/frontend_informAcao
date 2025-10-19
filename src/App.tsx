import React, { useState } from 'react';
import { TrendingUp, Shield } from 'lucide-react';
import { useStock } from './hooks/useStock';
import { useSmartStock } from './hooks/useSmartStock';
import StockDetails from './components/StockDetails';
import InsightsPanel from './components/InsightsPanel';
import IndicatorsPanel from './components/IndicatorsPanel';
import StockSearch from './components/StockSearch';
import HistoricalIndicators from './components/HistoricalIndicators';
import PriceStatistics from './components/PriceStatistics';
import PageInfo from './components/PageInfo';
import { StockSimple } from './types/stock';

function App() {
  const [selectedStock, setSelectedStock] = useState<string | null>(null);
  
  // Hooks para dados específicos da ação selecionada
  const { stock, loading: stockLoading, error: stockError } = useStock(selectedStock);
  const { details: smartDetails, loading: smartLoading, error: smartError } = useSmartStock(selectedStock);

  const handleStockSelect = (stock: StockSimple) => {
    const symbol = stock.symbol || stock.ativo;
    if (symbol) {
      setSelectedStock(symbol);
    }
  };
  
  const handleSearch = (query: string) => {
    console.log('🎯 APP: handleSearch chamado com:', query);
    console.log('🎯 APP: Tipo da query:', typeof query);
    console.log('🎯 APP: Query length:', query.length);
    const upperQuery = query.toUpperCase().trim();
    console.log('🎯 APP: Query uppercase:', upperQuery);
    console.log('🎯 APP: Query após trim:', upperQuery);
    console.log('🎯 APP: Definindo selectedStock como:', upperQuery);
    setSelectedStock(upperQuery);
    console.log('🎯 APP: selectedStock definido!');
  };

  // Usa o hook inteligente que detecta automaticamente o tipo de ticker

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-600 p-2 rounded-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">InformAção</h1>
                <p className="text-sm text-gray-500">Análise de Ações</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Shield className="h-4 w-4" />
              <span>Dados educacionais</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Busca e Ações Populares */}
          <div className="lg:col-span-1 space-y-6">
            {/* Busca */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">🔍 Buscar Ação</h2>
              <StockSearch onSearch={handleSearch} />
            </div>
            
          </div>
          
          {/* Conteúdo Principal */}
          <div className="lg:col-span-2">
            {selectedStock ? (
              <div className="space-y-6">
                {/* Detalhes da Ação */}
                <div className="bg-white rounded-lg shadow p-6">
                  <StockDetails 
                    stock={stock} 
                    loading={stockLoading} 
                    error={stockError}
                    indicators={smartDetails?.indicators}
                    pageInfo={smartDetails?.pageInfo}
                    smartLoading={smartLoading}
                    smartError={smartError}
                  />
                </div>
                
                {/* Estatísticas de Preços */}
                {smartDetails?.statistics && (
                  <div className="bg-white rounded-lg shadow p-6">
                    <PriceStatistics 
                      statistics={smartDetails.statistics}
                      loading={smartLoading}
                      error={smartError}
                      currency={smartDetails.tickerType === 'br' ? 'BRL' : 'USD'}
                    />
                  </div>
                )}
                
                {/* Indicadores Históricos */}
                {smartDetails?.indicators && (
                  <div className="bg-white rounded-lg shadow p-6">
                    <HistoricalIndicators 
                      indicators={smartDetails.indicators}
                      loading={smartLoading}
                      error={smartError}
                    />
                  </div>
                )}
                
                {/* Informações da Empresa (apenas para ações brasileiras) */}
                {smartDetails?.pageInfo && smartDetails.tickerType === 'br' && (
                  <div className="bg-white rounded-lg shadow p-6">
                    <PageInfo 
                      pageInfo={smartDetails.pageInfo}
                      loading={smartLoading}
                      error={smartError}
                      ticker={selectedStock}
                    />
                  </div>
                )}
                
                {/* Insights */}
                {stock && (
                  <div className="bg-white rounded-lg shadow p-6">
                    <InsightsPanel insights={stock.insights} />
                  </div>
                )}
                
                {/* Indicadores (compatibilidade) */}
                {stock && (
                  <div className="bg-white rounded-lg shadow p-6">
                    <IndicatorsPanel 
                      stock={stock} 
                      indicators={smartDetails?.indicators}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <div className="text-6xl mb-4">📊</div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Selecione uma Ação
                </h2>
                <p className="text-gray-600">
                  Escolha uma ação da lista ao lado ou busque por um símbolo específico
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">
              <strong>InformAção</strong> - Sistema de análise de ações para fins educacionais
            </p>
            <p>
              Dados fornecidos pela API InformAção • Não é recomendação de investimento
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
