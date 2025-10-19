// Teste simples da API
console.log('🧪 Iniciando teste da API...');

async function testAPI() {
  try {
    console.log('1. Testando health check...');
    const healthResponse = await fetch('http://localhost:8000/health');
    console.log('Health response status:', healthResponse.status);
    const healthData = await healthResponse.json();
    console.log('Health data:', healthData);
    
    console.log('2. Testando busca de ações...');
    const searchResponse = await fetch('http://localhost:8000/api/stocks/search?q=VALE');
    console.log('Search response status:', searchResponse.status);
    const searchData = await searchResponse.json();
    console.log('Search data:', searchData);
    
    console.log('✅ Teste concluído com sucesso!');
    return { health: healthData, search: searchData };
  } catch (error) {
    console.error('❌ Erro no teste:', error);
    throw error;
  }
}

// Executar teste
testAPI().then(result => {
  console.log('Resultado final:', result);
}).catch(error => {
  console.error('Erro final:', error);
});

export default testAPI;

