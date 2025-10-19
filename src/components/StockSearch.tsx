import React, { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { stockService } from '../services/stockService';
import { StockSimple } from '../types/stock';

interface StockSearchProps {
  onSearch: (query: string) => void;
}

const StockSearch: React.FC<StockSearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<StockSimple[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearch = async (searchQuery: string) => {
    console.log('🔍 handleSearch chamado com:', searchQuery);
    if (!searchQuery.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }
    
    setLoading(true);
    console.log('🔄 Iniciando busca...');
    try {
      const searchResult = await stockService.searchStocks(searchQuery);
      console.log('✅ Resultado da busca:', searchResult);
      setResults(searchResult.stocks);
      setShowResults(true);
    } catch (error) {
      console.error('❌ Erro na busca:', error);
      setResults([]);
      setShowResults(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('📝 handleSubmit chamado com query:', query);
    console.log('📝 Query trim:', query.trim());
    console.log('📝 Query length:', query.length);
    
    if (query.trim()) {
      console.log('🚀 Chamando onSearch com:', query);
      onSearch(query);
      setShowResults(false);
    } else {
      console.log('❌ Query vazia, não fazendo nada');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log('⌨️ handleInputChange com valor:', value);
    setQuery(value);
    
    // Desabilitar busca automática temporariamente para debug
    // Limpar timeout anterior
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Debounce search - DESABILITADO TEMPORARIAMENTE
    // timeoutRef.current = setTimeout(() => {
    //   console.log('⏰ Timeout executado para valor:', value);
    //   if (value.trim()) {
    //     handleSearch(value);
    //   } else {
    //     setResults([]);
    //     setShowResults(false);
    //   }
    // }, 300);
  };

  // Limpar timeout quando componente desmontar
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleResultClick = (stock: StockSimple) => {
    const symbol = stock.symbol || stock.ativo;
    console.log('🎯 STOCKSEARCH: handleResultClick com stock:', stock);
    console.log('🎯 STOCKSEARCH: symbol extraído:', symbol);
    if (symbol) {
      onSearch(symbol);
      setQuery(symbol);
      setShowResults(false);
    }
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Buscar ações (ex: banco, petro, apple)"
            className="w-full px-4 py-3 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          {loading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
            </div>
          )}
        </div>
        <button
          type="submit"
          className="mt-2 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {loading ? 'Buscando...' : `Buscar (${query.length} chars)`}
        </button>
      </form>
      
      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs text-gray-500 mb-2 px-2">
              Resultados da busca ({results.length})
            </div>
            {results.map((stock) => (
              <div
                key={stock.symbol}
                className="flex items-center justify-between p-2 hover:bg-gray-50 cursor-pointer rounded"
                onClick={() => handleResultClick(stock)}
              >
                <div className="flex-1">
                  <div className="font-semibold text-sm">{stock.symbol}</div>
                  <div className="text-xs text-gray-600 truncate">{stock.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">
                    R$ {stock.price.toFixed(2)}
                  </div>
                  <div className={`text-xs ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {stock.change >= 0 ? '+' : ''}{stock.change_percent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StockSearch;



