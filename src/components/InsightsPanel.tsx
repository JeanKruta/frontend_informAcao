import React from 'react';
import { Insight } from '../types/stock';

interface InsightsPanelProps {
  insights: Insight[];
}

const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights }) => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive': return '✅';
      case 'negative': return '❌';
      case 'warning': return '⚠️';
      case 'neutral': return 'ℹ️';
      default: return '📊';
    }
  };
  
  const getInsightColor = (type: string) => {
    switch (type) {
      case 'positive': return 'border-l-green-500 bg-green-50';
      case 'negative': return 'border-l-red-500 bg-red-50';
      case 'warning': return 'border-l-yellow-500 bg-yellow-50';
      case 'neutral': return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };
  
  if (!insights || insights.length === 0) {
    return (
      <div className="insights-panel">
        <h3 className="text-lg font-semibold mb-4">💡 Insights</h3>
        <p className="text-gray-500">Nenhum insight disponível para esta ação.</p>
      </div>
    );
  }
  
  return (
    <div className="insights-panel">
      <h3 className="text-lg font-semibold mb-4">💡 Insights Automáticos</h3>
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div 
            key={index} 
            className={`p-4 rounded-lg border-l-4 ${getInsightColor(insight.type)}`}
          >
            <div className="flex items-start">
              <span className="text-2xl mr-3">{getInsightIcon(insight.type)}</span>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">
                  {insight.title}
                </h4>
                <p className="text-gray-700 text-sm mb-2">
                  {insight.description}
                </p>
                {((insight.value !== null && insight.value !== undefined) || (insight.benchmark !== null && insight.benchmark !== undefined)) && (
                  <div className="flex gap-4 text-xs text-gray-600">
                    {insight.value !== null && insight.value !== undefined && (
                      <span>Valor: <strong>{insight.value.toFixed(2)}</strong></span>
                    )}
                    {insight.benchmark !== null && insight.benchmark !== undefined && (
                      <span>Benchmark: <strong>{insight.benchmark.toFixed(2)}</strong></span>
                    )}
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

export default InsightsPanel;

