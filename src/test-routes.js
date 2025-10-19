// Teste específico para verificar se as rotas estão sendo usadas corretamente
// Execute este arquivo no navegador para testar

console.log('🧪 Testando uso correto das rotas por tipo de ticker...');

// Função para testar detecção de ticker
function testTickerDetection() {
  const testCases = [
    { ticker: 'BBAS3', expected: 'br', description: 'Ticker brasileiro' },
    { ticker: 'VALE3', expected: 'br', description: 'Ticker brasileiro' },
    { ticker: 'PETR4', expected: 'br', description: 'Ticker brasileiro' },
    { ticker: 'AAPL', expected: 'usa', description: 'Ticker americano' },
    { ticker: 'GOOGL', expected: 'usa', description: 'Ticker americano' },
    { ticker: 'MSFT', expected: 'usa', description: 'Ticker americano' },
    { ticker: 'INVALID', expected: 'unknown', description: 'Ticker inválido' },
    { ticker: '123', expected: 'unknown', description: 'Ticker inválido' }
  ];
  
  console.log('\n🔍 Testando detecção de tipo de ticker:');
  console.log('=====================================');
  
  testCases.forEach(({ ticker, expected, description }) => {
    // Simular a função detectTickerType
    function detectTickerType(ticker) {
      if (!ticker || typeof ticker !== 'string') return 'unknown';
      
      // Ticker brasileiro: 4 letras + 1 número
      if (/^[A-Z]{4}[0-9]$/.test(ticker.toUpperCase())) return 'br';
      
      // Ticker americano: 1-5 letras
      if (/^[A-Z]{1,5}$/.test(ticker.toUpperCase())) return 'usa';
      
      return 'unknown';
    }
    
    const result = detectTickerType(ticker);
    const status = result === expected ? '✅' : '❌';
    
    console.log(`${status} ${ticker} → ${result} (esperado: ${expected}) - ${description}`);
  });
}

// Função para testar rotas corretas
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
          console.log(`   ✅ Sucesso: ${route}`);
        } else {
          console.log(`   ❌ Erro ${response.status}: ${route}`);
        }
      } catch (error) {
        console.log(`   ❌ Erro de rede: ${route} - ${error.message}`);
      }
    }
  }
}

// Função para testar integração completa
async function testFullIntegration() {
  console.log('\n🚀 Testando integração completa:');
  console.log('================================');
  
  // Simular o comportamento do App.tsx
  const testTickers = ['BBAS3', 'AAPL', 'VALE3', 'GOOGL'];
  
  for (const ticker of testTickers) {
    console.log(`\n📈 Testando ${ticker}:`);
    
    // Detectar tipo
    function detectTickerType(ticker) {
      if (!ticker || typeof ticker !== 'string') return 'unknown';
      if (/^[A-Z]{4}[0-9]$/.test(ticker.toUpperCase())) return 'br';
      if (/^[A-Z]{1,5}$/.test(ticker.toUpperCase())) return 'usa';
      return 'unknown';
    }
    
    const tickerType = detectTickerType(ticker);
    console.log(`   Tipo detectado: ${tickerType}`);
    
    if (tickerType === 'br') {
      console.log('   🇧🇷 Usando rotas brasileiras (/api/stocks/)');
      // Aqui seria chamado useBrStockDetails
    } else if (tickerType === 'usa') {
      console.log('   🇺🇸 Usando rotas americanas (/api/stocks-usa/)');
      // Aqui seria chamado useUsaStockDetails
    } else {
      console.log('   ❓ Ticker não reconhecido');
    }
  }
}

// Executar todos os testes
async function runAllTests() {
  testTickerDetection();
  await testCorrectRoutes();
  await testFullIntegration();
  
  console.log('\n🎉 Testes concluídos!');
  console.log('\n💡 Verificações:');
  console.log('• Tickers brasileiros (4 letras + 1 número) devem usar /api/stocks/');
  console.log('• Tickers americanos (1-5 letras) devem usar /api/stocks-usa/');
  console.log('• A detecção de tipo deve funcionar corretamente');
  console.log('• As rotas devem retornar dados válidos');
}

// Executar os testes
runAllTests().catch(console.error);

// Funções para teste manual
window.testTicker = (ticker) => {
  function detectTickerType(ticker) {
    if (!ticker || typeof ticker !== 'string') return 'unknown';
    if (/^[A-Z]{4}[0-9]$/.test(ticker.toUpperCase())) return 'br';
    if (/^[A-Z]{1,5}$/.test(ticker.toUpperCase())) return 'usa';
    return 'unknown';
  }
  
  const type = detectTickerType(ticker);
  console.log(`Ticker ${ticker} → Tipo: ${type}`);
  return type;
};

window.testRoute = async (ticker) => {
  const type = window.testTicker(ticker);
  const baseUrl = 'http://localhost:8000';
  
  if (type === 'br') {
    const route = `${baseUrl}/api/stocks/${ticker}/historical-info`;
    console.log(`Testando rota brasileira: ${route}`);
    try {
      const response = await fetch(route);
      const data = await response.json();
      console.log('Resposta:', data);
      return data;
    } catch (error) {
      console.error('Erro:', error);
      return null;
    }
  } else if (type === 'usa') {
    const route = `${baseUrl}/api/stocks-usa/${ticker}/historical-info`;
    console.log(`Testando rota americana: ${route}`);
    try {
      const response = await fetch(route);
      const data = await response.json();
      console.log('Resposta:', data);
      return data;
    } catch (error) {
      console.error('Erro:', error);
      return null;
    }
  } else {
    console.log('Ticker não reconhecido');
    return null;
  }
};

console.log('\n💡 Funções disponíveis:');
console.log('• testTicker("BBAS3") - testa detecção de tipo');
console.log('• testRoute("AAPL") - testa rota específica');

