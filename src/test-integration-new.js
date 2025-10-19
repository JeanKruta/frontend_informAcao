// Teste de integração com as novas rotas da API
// Execute este arquivo no navegador para testar a integração

console.log('🧪 Iniciando teste de integração com as novas rotas...');

// Função para testar as rotas
async function testApiIntegration() {
  const API_BASE_URL = 'http://localhost:8000';
  
  const tests = [
    {
      name: 'Health Check',
      url: `${API_BASE_URL}/health`,
      method: 'GET'
    },
    {
      name: 'Ações Brasileiras',
      url: `${API_BASE_URL}/api/stocks`,
      method: 'GET'
    },
    {
      name: 'Ações Americanas',
      url: `${API_BASE_URL}/api/stocks-usa`,
      method: 'GET'
    },
    {
      name: 'Informações Históricas BBAS3',
      url: `${API_BASE_URL}/api/stocks/BBAS3/historical-info`,
      method: 'GET'
    },
    {
      name: 'Preços Históricos BBAS3',
      url: `${API_BASE_URL}/api/stocks/BBAS3/historical-prices`,
      method: 'GET'
    },
    {
      name: 'Informações da Página BBAS3',
      url: `${API_BASE_URL}/api/stocks/BBAS3/page-info`,
      method: 'GET'
    },
    {
      name: 'Informações Históricas AAPL',
      url: `${API_BASE_URL}/api/stocks-usa/AAPL/historical-info`,
      method: 'GET'
    },
    {
      name: 'Preços Históricos AAPL',
      url: `${API_BASE_URL}/api/stocks-usa/AAPL/historical-prices`,
      method: 'GET'
    }
  ];
  
  const results = [];
  
  for (const test of tests) {
    try {
      console.log(`\n🔍 Testando: ${test.name}`);
      console.log(`   URL: ${test.url}`);
      
      const startTime = Date.now();
      const response = await fetch(test.url, {
        method: test.method,
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      if (response.ok) {
        const data = await response.json();
        console.log(`   ✅ Sucesso (${duration}ms)`);
        console.log(`   📊 Dados recebidos:`, data);
        
        results.push({
          name: test.name,
          status: 'success',
          duration: duration,
          data: data
        });
      } else {
        console.log(`   ❌ Erro HTTP ${response.status}`);
        results.push({
          name: test.name,
          status: 'error',
          duration: duration,
          error: `HTTP ${response.status}`
        });
      }
    } catch (error) {
      console.log(`   ❌ Erro: ${error.message}`);
      results.push({
        name: test.name,
        status: 'error',
        duration: 0,
        error: error.message
      });
    }
  }
  
  // Resumo dos testes
  console.log('\n📋 RESUMO DOS TESTES:');
  console.log('====================');
  
  const successful = results.filter(r => r.status === 'success');
  const failed = results.filter(r => r.status === 'error');
  
  console.log(`✅ Sucessos: ${successful.length}`);
  console.log(`❌ Falhas: ${failed.length}`);
  console.log(`📊 Total: ${results.length}`);
  
  if (successful.length > 0) {
    console.log('\n✅ TESTES BEM-SUCEDIDOS:');
    successful.forEach(result => {
      console.log(`   • ${result.name} (${result.duration}ms)`);
    });
  }
  
  if (failed.length > 0) {
    console.log('\n❌ TESTES FALHARAM:');
    failed.forEach(result => {
      console.log(`   • ${result.name}: ${result.error}`);
    });
  }
  
  // Teste de performance
  const avgDuration = successful.reduce((sum, r) => sum + r.duration, 0) / successful.length;
  console.log(`\n⚡ Performance média: ${avgDuration.toFixed(2)}ms`);
  
  if (avgDuration < 1000) {
    console.log('🚀 Performance excelente!');
  } else if (avgDuration < 3000) {
    console.log('👍 Performance boa');
  } else {
    console.log('⚠️ Performance pode ser melhorada');
  }
  
  return results;
}

// Executar os testes
testApiIntegration()
  .then(results => {
    console.log('\n🎉 Teste de integração concluído!');
    console.log('Resultados salvos na variável "results"');
    
    // Salvar resultados globalmente para inspeção
    window.testResults = results;
  })
  .catch(error => {
    console.error('💥 Erro durante o teste:', error);
  });

// Função para testar componentes específicos
window.testSpecificEndpoint = async (endpoint) => {
  try {
    const response = await fetch(`http://localhost:8000${endpoint}`);
    const data = await response.json();
    console.log(`Resultado de ${endpoint}:`, data);
    return data;
  } catch (error) {
    console.error(`Erro ao testar ${endpoint}:`, error);
    return null;
  }
};

console.log('\n💡 Dicas:');
console.log('• Use testSpecificEndpoint("/api/stocks") para testar um endpoint específico');
console.log('• Use window.testResults para ver todos os resultados');
console.log('• Verifique o console para logs detalhados');

