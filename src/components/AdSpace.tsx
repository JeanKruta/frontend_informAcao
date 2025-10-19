import React from 'react';

interface AdSpaceProps {
  size?: 'banner' | 'rectangle' | 'square' | 'skyscraper';
  position?: 'top' | 'middle' | 'bottom' | 'sidebar';
  className?: string;
}

const AdSpace: React.FC<AdSpaceProps> = ({ 
  size = 'banner', 
  position = 'middle',
  className = '' 
}) => {
  const getAdDimensions = () => {
    switch (size) {
      case 'banner':
        return 'w-full h-24 md:h-32';
      case 'rectangle':
        return 'w-full h-48 md:h-64';
      case 'square':
        return 'w-64 h-64 mx-auto';
      case 'skyscraper':
        return 'w-32 h-96';
      default:
        return 'w-full h-24';
    }
  };

  const getAdContent = () => {
    switch (size) {
      case 'banner':
        return {
          title: 'Anúncio 728x90',
          description: 'Banner horizontal',
          placeholder: '728 x 90'
        };
      case 'rectangle':
        return {
          title: 'Anúncio 300x250',
          description: 'Retângulo médio',
          placeholder: '300 x 250'
        };
      case 'square':
        return {
          title: 'Anúncio 250x250',
          description: 'Quadrado',
          placeholder: '250 x 250'
        };
      case 'skyscraper':
        return {
          title: 'Anúncio 160x600',
          description: 'Arranha-céu',
          placeholder: '160 x 600'
        };
      default:
        return {
          title: 'Anúncio',
          description: 'Espaço publicitário',
          placeholder: 'Ad Space'
        };
    }
  };

  const adContent = getAdContent();

  return (
    <div className={`${getAdDimensions()} ${className}`}>
      <div className="w-full h-full bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-center p-4 hover:bg-gray-50 transition-colors">
        <div className="text-gray-500 text-sm font-medium mb-1">
          {adContent.title}
        </div>
        <div className="text-gray-400 text-xs mb-2">
          {adContent.description}
        </div>
        <div className="text-gray-300 text-xs font-mono">
          {adContent.placeholder}
        </div>
        <div className="text-gray-400 text-xs mt-2">
          💰 Espaço para anúncio
        </div>
      </div>
    </div>
  );
};

export default AdSpace;
