import React from 'react';
import { Building2, MapPin, Users, Calendar, DollarSign } from 'lucide-react';
import { PageInfo as PageInfoType } from '../types/stock';

interface PageInfoProps {
  pageInfo: PageInfoType;
  loading?: boolean;
  error?: string | null;
  ticker?: string; // Adicionar ticker para mapeamento de setores
}

export default function PageInfo({ pageInfo, loading, error, ticker }: PageInfoProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">🏢 Informações da Empresa</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-100 animate-pulse rounded-lg p-4 h-16"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">🏢 Informações da Empresa</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">❌ {error}</p>
        </div>
      </div>
    );
  }

  if (!pageInfo || Object.keys(pageInfo).length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">🏢 Informações da Empresa</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600">Nenhuma informação disponível</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (value?: number) => {
    if (!value) return 'N/A';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatNumber = (value?: number) => {
    if (!value) return 'N/A';
    return new Intl.NumberFormat('pt-BR').format(value);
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

  const getSectorInfo = (ticker?: string) => {
    if (!ticker) return { setor: 'Não identificado', subsetor: 'Não identificado' };
    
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

  const sectorInfo = getSectorInfo(ticker);

  const infoItems = [
    {
      key: 'empresa',
      label: 'Empresa',
      value: pageInfo.empresa ? cleanCompanyName(pageInfo.empresa) : undefined,
      icon: <Building2 className="h-4 w-4 text-blue-500" />,
      category: 'Identificação'
    },
    {
      key: 'setor',
      label: 'Setor',
      value: sectorInfo.setor,
      icon: <MapPin className="h-4 w-4 text-green-500" />,
      category: 'Classificação'
    },
    {
      key: 'subsetor',
      label: 'Subsetor',
      value: sectorInfo.subsetor,
      icon: <MapPin className="h-4 w-4 text-green-500" />,
      category: 'Classificação'
    },
    {
      key: 'segmento',
      label: 'Segmento',
      value: 'Não especificado', // Sempre mostrar "Não especificado" já que o backend não fornece dados corretos
      icon: <MapPin className="h-4 w-4 text-green-500" />,
      category: 'Classificação'
    },
    {
      key: 'funcionarios',
      label: 'Funcionários',
      value: pageInfo.funcionarios ? formatNumber(pageInfo.funcionarios) : undefined,
      icon: <Users className="h-4 w-4 text-purple-500" />,
      category: 'Recursos Humanos'
    },
    {
      key: 'fundacao',
      label: 'Fundação',
      value: pageInfo.fundacao,
      icon: <Calendar className="h-4 w-4 text-orange-500" />,
      category: 'Histórico'
    },
    {
      key: 'valor_atual',
      label: 'Valor Atual',
      value: pageInfo.valor_atual ? formatCurrency(pageInfo.valor_atual) : undefined,
      icon: <DollarSign className="h-4 w-4 text-green-500" />,
      category: 'Financeiro'
    }
  ].filter(item => item.value);

  // Agrupar por categoria
  const groupedItems = infoItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as { [key: string]: typeof infoItems });

  const categoryIcons = {
    'Identificação': '🏢',
    'Classificação': '🏷️',
    'Recursos Humanos': '👥',
    'Histórico': '📅',
    'Financeiro': '💰'
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">🏢 Informações da Empresa</h3>
      
      {Object.entries(groupedItems).map(([category, items]) => (
        <div key={category} className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{categoryIcons[category as keyof typeof categoryIcons]}</span>
            <h4 className="text-md font-semibold text-gray-800">{category}</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
              <div key={item.key} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  {item.icon}
                  <div className="flex-1">
                    <h5 className="text-sm font-medium text-gray-500">{item.label}</h5>
                    <p className="text-lg font-semibold text-gray-900">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

    </div>
  );
}
