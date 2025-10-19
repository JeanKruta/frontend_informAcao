// Teste de integração com a API InformAção
import InformacaoAPI from './services/InformacaoAPI';

const testAPI = async () => {
  const api = new InformacaoAPI();
  
  console.log('🧪 Iniciando testes de integração...');
  
  try {
    // Teste 1: Health Check
    console.log('\n1. Testando Health Check...');
    const health = await api.healthCheck();
    console.log('✅ Health Check:', health);
    
    // Teste 2: Ações Populares
    console.log('\n2. Testando Ações Populares...');
    const popularStocks = await api.getPopularStocks();
    console.log(`✅ ${popularStocks.length} ações populares encontradas:`, popularStocks);
    
    // Teste 3: Busca de Ações
    console.log('\n3. Testando Busca de Ações...');
    const searchResult = await api.searchStocks('VALE');
    console.log(`✅ ${searchResult.total} ações encontradas na busca:`, searchResult);
    
    // Teste 4: Dados de Ação Específica
    if (popularStocks.length > 0) {
      const firstStock = popularStocks[0];
      console.log(`\n4. Testando dados da ação ${firstStock.symbol}...`);
      const stockData = await api.getStock(firstStock.symbol);
      console.log('✅ Dados da ação:', stockData);
      
      // Teste 5: Gerar Insights
      console.log(`\n5. Testando geração de insights para ${firstStock.symbol}...`);
      const insights = await api.generateInsights(firstStock.symbol);
      console.log(`✅ ${insights.insights_generated} insights gerados:`, insights);
    }
    
    console.log('\n🎉 Todos os testes passaram! A integração está funcionando.');
    
  } catch (error) {
    console.error('❌ Erro nos testes:', error);
    console.log('\n💡 Verifique se a API está rodando em http://localhost:8000');
  }
};

// Executar testes se o arquivo for executado diretamente
if (typeof window === 'undefined') {
  testAPI();
}

export default testAPI;

