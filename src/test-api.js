// Teste simples para verificar a conexão com a API
const testAPI = async () => {
  try {
    console.log('🧪 Testando conexão com a API...');
    
    // Teste 1: Health check
    const healthResponse = await fetch('http://localhost:8000/health');
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
    
    // Teste 2: Busca de ações
    const searchResponse = await fetch('http://localhost:8000/api/stocks/search?q=BBAS3');
    const searchData = await searchResponse.json();
    console.log('✅ Busca de ações:', searchData);
    
    // Teste 3: Ações populares
    const popularResponse = await fetch('http://localhost:8000/api/stocks/');
    const popularData = await popularResponse.json();
    console.log('✅ Ações populares:', popularData.slice(0, 2));
    
    console.log('🎉 Todos os testes passaram!');
    
  } catch (error) {
    console.error('❌ Erro no teste da API:', error);
  }
};

// Executar teste
testAPI();

