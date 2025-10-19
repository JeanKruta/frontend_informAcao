import React from 'react';
import { Building2, Users, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import { StockData } from '../types/stock';

interface CompanyInfoProps {
  stock: StockData;
}

const CompanyInfo: React.FC<CompanyInfoProps> = ({ stock }) => {
  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('pt-BR').format(value);
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Baixo': return 'text-green-600';
      case 'Médio': return 'text-yellow-600';
      case 'Alto': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-600';
    if (grade.startsWith('B')) return 'text-yellow-600';
    if (grade.startsWith('C')) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
        <Building2 className="h-5 w-5 mr-2" />
        Informações da Empresa
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Informações Básicas */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Building2 className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Setor</p>
              <p className="font-semibold text-gray-900">{stock.sector}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Building2 className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Subsetor</p>
              <p className="font-semibold text-gray-900">{stock.subsector}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Users className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Funcionários</p>
              <p className="font-semibold text-gray-900">{formatNumber(stock.employees || 0)}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Calendar className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Fundada em</p>
              <p className="font-semibold text-gray-900">{stock.founded}</p>
            </div>
          </div>
        </div>

        {/* Análise de Risco */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Nível de Risco</p>
              <p className={`font-semibold ${getRiskColor(stock.risk_level || 'N/A')}`}>
                {stock.risk_level || 'N/A'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Nota de Investimento</p>
              <p className={`font-semibold ${getGradeColor(stock.investment_grade || 'N/A')}`}>
                {stock.investment_grade || 'N/A'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Beta (Volatilidade)</p>
              <p className="font-semibold text-gray-900">
                {stock.beta ? stock.beta.toFixed(2) : 'N/A'} 
                <span className="text-xs text-gray-500 ml-1">
                  {stock.beta ? `(${stock.beta > 1 ? 'Mais volátil' : 'Menos volátil'} que o mercado)` : ''}
                </span>
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-sm text-gray-600">Volatilidade Anual</p>
              <p className="font-semibold text-gray-900">{stock.volatility ? stock.volatility.toFixed(1) + '%' : 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Explicação Didática */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">💡 O que isso significa?</h4>
        <div className="text-sm text-blue-800 space-y-2">
          <p>
            <strong>Beta {stock.beta ? stock.beta.toFixed(2) : 'N/A'}:</strong> {stock.beta ? `Esta ação é ${stock.beta > 1 ? 'mais' : 'menos'} volátil que o mercado. ${stock.beta > 1 ? 'Se o mercado subir 10%, ela pode subir mais. Se cair 10%, pode cair mais também.' : 'Se o mercado subir 10%, ela pode subir menos. Se cair 10%, pode cair menos também.'}` : 'Dados não disponíveis.'}
          </p>
          <p>
            <strong>Nível de Risco {stock.risk_level}:</strong> 
            {stock.risk_level === 'Baixo' && ' Investimento mais conservador, ideal para quem quer segurança.'}
            {stock.risk_level === 'Médio' && ' Investimento equilibrado, com risco moderado e potencial de retorno razoável.'}
            {stock.risk_level === 'Alto' && ' Investimento arriscado, pode ter grandes ganhos ou grandes perdas.'}
          </p>
          <p>
            <strong>Nota {stock.investment_grade || 'N/A'}:</strong> 
            {stock.investment_grade && stock.investment_grade.startsWith('A') && ' Excelente qualidade, baixo risco de calote.'}
            {stock.investment_grade && stock.investment_grade.startsWith('B') && ' Boa qualidade, risco moderado.'}
            {stock.investment_grade && stock.investment_grade.startsWith('C') && ' Qualidade regular, maior risco.'}
            {stock.investment_grade && stock.investment_grade.startsWith('D') && ' Qualidade ruim, alto risco.'}
            {!stock.investment_grade && ' Dados não disponíveis.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;
