import React from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Info } from 'lucide-react';
import { Insight } from '../types/stock';

interface InsightsProps {
  insights: Insight[];
}

const Insights: React.FC<InsightsProps> = ({ insights }) => {
  const getIcon = (type: Insight['type']) => {
    switch (type) {
      case 'positive':
        return <TrendingUp className="h-5 w-5 text-success-600" />;
      case 'negative':
        return <TrendingDown className="h-5 w-5 text-danger-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-warning-600" />;
      default:
        return <Info className="h-5 w-5 text-gray-600" />;
    }
  };

  const getBgColor = (type: Insight['type']) => {
    switch (type) {
      case 'positive':
        return 'bg-success-50 border-success-200';
      case 'negative':
        return 'bg-danger-50 border-danger-200';
      case 'warning':
        return 'bg-warning-50 border-warning-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getTextColor = (type: Insight['type']) => {
    switch (type) {
      case 'positive':
        return 'text-success-800';
      case 'negative':
        return 'text-danger-800';
      case 'warning':
        return 'text-warning-800';
      default:
        return 'text-gray-800';
    }
  };

  if (insights.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
        <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-600">Nenhum insight disponível para esta ação.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">Análise Automática</h3>
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border ${getBgColor(insight.type)}`}
          >
            <div className="flex items-start space-x-3">
              {getIcon(insight.type)}
              <div className="flex-1">
                <h4 className={`font-semibold ${getTextColor(insight.type)}`}>
                  {insight.title}
                </h4>
                <p className="text-gray-700 mt-1 text-sm">
                  {insight.description}
                </p>
                {insight.value && insight.benchmark && (
                  <div className="mt-2 flex items-center space-x-4 text-xs text-gray-600">
                    <span>Valor atual: <strong>{insight.value}%</strong></span>
                    <span>Média setorial: <strong>{insight.benchmark}%</strong></span>
                    <span className={`font-semibold ${
                      insight.value > insight.benchmark ? 'text-success-600' : 'text-danger-600'
                    }`}>
                      {insight.value > insight.benchmark ? '↑' : '↓'} {Math.abs(insight.value - insight.benchmark).toFixed(1)}pp
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
