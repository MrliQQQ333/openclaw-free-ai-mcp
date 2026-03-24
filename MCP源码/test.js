/**
 * 测试脚本
 * 测试免费AI MCP服务器
 */

// 模拟MCP调用
async function test() {
  console.log('测试免费AI MCP服务器');
  console.log('=' .repeat(50));
  
  // 测试配置
  const config = {
    deepseekApiKey: process.env.DEEPSEEK_API_KEY,
  };
  
  console.log('\n1. 检查环境配置:');
  console.log('   DeepSeek API Key:', config.deepseekApiKey ? '已设置' : '未设置');
  
  // 测试DeepSeek API
  if (config.deepseekApiKey) {
    console.log('\n2. 测试DeepSeek API:');
    try {
      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.deepseekApiKey}`,
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            { role: 'user', content: '你好，请简单介绍一下自己' }
          ],
          max_tokens: 100,
        }),
      });
      
      const data = await response.json();
      console.log('   状态:', response.status);
      console.log('   回复:', data.choices?.[0]?.message?.content || '无');
    } catch (error) {
      console.log('   错误:', error.message);
    }
  }
  
  console.log('\n3. MCP工具列表:');
  const tools = [
    'doubao_chat - 调用豆包AI',
    'deepseek_chat - 调用DeepSeek AI',
    'kimi_chat - 调用Kimi AI',
    'batch_chat - 批量调用多个AI',
    'get_status - 获取服务状态',
  ];
  tools.forEach(t => console.log('   -', t));
  
  console.log('\n测试完成！');
}

test().catch(console.error);
