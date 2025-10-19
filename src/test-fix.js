// Teste para verificar se a correção está funcionando
// Execute este arquivo no navegador para testar

console.log('🧪 Testando correção de detecção de tipo de ticker...');

// Função para testar a detecção de tipo
function testTickerDetection() {
  const testCases = [
    { ticker: 'BBAS3', expected: 'br', description: 'Ação brasileira' },
    { ticker: 'VALE3', expected: 'br', description: 'Ação brasileira' },
    { ticker: 'PETR4', expected: 'br', description: 'Ação brasileira' },
    { ticker: 'AAPL', expected: 'usa', description: 'Ação americana' },
    { ticker: 'GOOGL', expected: 'usa', description: 'Ação americana' },
    { ticker: 'MSFT', expected: 'usa', description: 'Ação americana' },
    { ticker: 'INVALID', expected: 'unknown', description: 'Ticker inválido' },
    { ticker: '123', expected: 'unknown', description: 'Ticker inválido' }
  ];
  
  console.log('\n🔍 Testando detecção de tipo de ticker:');
  console.log('=====================================');
  
  testCases.forEach(({ ticker, expected, description }) => {
    const isBrazilian = /^[A-Z]{4}[0-9]$/.test(ticker);
    const isAmerican = /^[A-Z]{1,5}$/.test(ticker);
    
    let detectedType = 'unknown';
    if (isBrazilian) detectedType = 'br';
    else if (isAmerican) detectedType = 'usa';
    
    const status = detectedType === expected ? '✅' : '❌';
    
    console.log(`${status} ${ticker} → ${detectedType} (esperado: ${expected}) - ${description}`);
  });
}

// Função para testar as rotas corretas
async function testCorrectRoutes() {
  const API_BASE_URL = 'http://localhost:8000';
  
  const testCases = [
    {
      ticker: 'BBAS3',
      type: 'br',
      routes: [
        `${API_BASE_URL}/api/stocks/BBAS3/historical-info`,
        `${API_BASE_URL}/api/stocks/BBAS3/historical-prices`,
        `${API_BASE_URL}/api/stocks/BBAS3/page-info`
      ]
    },
    {
      ticker: 'AAPL',
      type: 'usa',
      routes: [
        `${API_BASE_URL}/api/stocks-usa/AAPL/historical-info`,
        `${API_BASE_URL}/api/stocks-usa/AAPL/historical-prices`
      ]
    }
  ];
  
  console.log('\n🌐 Testando rotas corretas:');
  console.log('==========================');
  
  for (const testCase of testCases) {
    console.log(`\n📊 Testando ${testCase.ticker} (${testCase.type}):`);
    
    for (const route of testCase.routes) {
      try {
        console.log(`   🔍 Testando: ${route}`);
        const response = await fetch(route);
        
        if (response.ok) {
          const data = await response.json();
          console.log(`   ✅ Sucesso: ${route}`);
          
          // Verifica se há dados válidos
          if (testCase.type === 'br') {
            if (route.includes('historical-info')) {
              const indicators = data.data?.indicators;
              if (indicators) {
                const hasValidData = Object.values(indicators).some(indicator => 
                  indicator.current_value !== null || indicator.avg_value !== null
                );
                console.log(`   📊 Indicadores válidos: ${hasValidData ? 'Sim' : 'Não'}`);
              }
            } else if (route.includes('historical-prices')) {
              const statistics = data.data?.statistics;
              if (statistics) {
                console.log(`   📈 Preço atual: R$ ${statistics.current_price}`);
                console.log(`   📈 Variação: ${statistics.variation}`);
              }
            } else if (route.includes('page-info')) {
              const pageInfo = data.data?.page_info;
              const hasPageInfo = pageInfo && Object.keys(pageInfo).length > 0;
              console.log(`   🏢 Informações da empresa: ${hasPageInfo ? 'Sim' : 'Não'}`);
            }
          }
        } else {
          console.log(`   ❌ Erro ${response.status}: ${route}`);
        }
      } catch (error) {
        console.log(`   ❌ Erro de rede: ${route} - ${error.message}`);
      }
    }
  }
}

// Função para testar a função fetchStockData
async function testFetchStockData() {
  console.log('\n🚀 Testando função fetchStockData:');
  console.log('==================================');
  
  // Simula a função fetchStockData
  async function fetchStockData(ticker, dataType) {
    const isBrazilian = /^[A-Z]{4}[0-9]$/.test(ticker);
    const baseUrl = isBrazilian ? '/api/stocks' : '/api/stocks-usa';
    const API_BASE_URL = 'http://localhost:8000';
    
    try {
      console.log(`🔍 Buscando ${dataType} para ${ticker} (${isBrazilian ? 'BR' : 'USA'})`);
      const response = await fetch(`${API_BASE_URL}${baseUrl}/${ticker}/${dataType}`);
      
      if (response.ok) {
        const data = await response.json();
        console.log(`✅ ${dataType} de ${ticker} recuperado com sucesso`);
        return data;
      } else {
        throw new Error(`Erro ${response.status}: Ação não encontrada`);
      }
    } catch (error) {
      console.error(`❌ Erro ao buscar ${dataType} de ${ticker}:`, error);
      throw error;
    }
  }
  
  const testCases = [
    { ticker: 'BBAS3', dataType: 'historical-info' },
    { ticker: 'BBAS3', dataType: 'historical-prices' },
    { ticker: 'BBAS3', dataType: 'page-info' },
    { ticker: 'AAPL', dataType: 'historical-info' },
    { ticker: 'AAPL', dataType: 'historical-prices' }
  ];
  
  for (const testCase of testCases) {
    try {
      const result = await fetchStockData(testCase.ticker, testCase.dataType);
      console.log(`✅ ${testCase.ticker} - ${testCase.dataType}: Sucesso`);
    } catch (error) {
      console.log(`❌ ${testCase.ticker} - ${testCase.dataType}: ${error.message}`);
    }
  }
}

// Executar todos os testes
async function runAllTests() {
  testTickerDetection();
  await testCorrectRoutes();
  await testFetchStockData();
  
  console.log('\n🎉 Testes concluídos!');
  console.log('\n💡 Verificações:');
  console.log('• Tickers brasileiros (4 letras + 1 número) devem usar /api/stocks/');
  console.log('• Tickers americanos (1-5 letras) devem usar /api/stocks-usa/');
  console.log('• A detecção de tipo deve funcionar corretamente');
  console.log('• As rotas devem retornar dados válidos');
  console.log('• A função fetchStockData deve funcionar para ambos os tipos');
}

// Executar os testes
runAllTests().catch(console.error);

// Funções para teste manual
window.testTicker = (ticker) => {
  const isBrazilian = /^[A-Z]{4}[0-9]$/.test(ticker);
  const isAmerican = /^[A-Z]{1,5}$/.test(ticker);
  
  let type = 'unknown';
  if (isBrazilian) type = 'br';
  else if (isAmerican) type = 'usa';
  
  console.log(`Ticker ${ticker} → Tipo: ${type}`);
  return type;
};

window.testRoute = async (ticker, dataType = 'historical-info') => {
  const type = window.testTicker(ticker);
  const baseUrl = type === 'br' ? '/api/stocks' : '/api/stocks-usa';
  const API_BASE_URL = 'http://localhost:8000';
  
  if (type === 'unknown') {
    console.log('Ticker não reconhecido');
    return null;
  }
  
  const route = `${API_BASE_URL}${baseUrl}/${ticker}/${dataType}`;
  console.log(`Testando rota: ${route}`);
  
  try {
    const response = await fetch(route);
    const data = await response.json();
    console.log('Resposta:', data);
    return data;
  } catch (error) {
    console.error('Erro:', error);
    return null;
  }
};

console.log('\n💡 Funções disponíveis:');
console.log('• testTicker("BBAS3") - testa detecção de tipo');
console.log('• testRoute("AAPL", "historical-info") - testa rota específica');

