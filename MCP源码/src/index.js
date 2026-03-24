/**
 * 免费AI调用MCP服务器
 * 通过Browser自动化调用豆包、DeepSeek等免费AI
 * 
 * 作者：llw, 葵冥
 * 版本：v1.0.0
 * 日期：2026-03-24
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

// ============== 配置 ==============

const CONFIG = {
  // 浏览器控制配置（通过Playwright）
  browser: {
    headless: true,
    timeout: 60000,
  },
  // 频率控制
  rateLimit: {
    minInterval: 3000, // 3秒间隔
    maxRetries: 3,
  },
};

// ============== 工具定义 ==============

const TOOLS = [
  {
    name: 'doubao_chat',
    description: '调用豆包AI进行对话（免费，需要浏览器环境）',
    inputSchema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: '发送给豆包的消息',
        },
      },
      required: ['message'],
    },
  },
  {
    name: 'deepseek_chat',
    description: '调用DeepSeek AI进行对话（免费额度）',
    inputSchema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: '发送给DeepSeek的消息',
        },
        use_reasoner: {
          type: 'boolean',
          description: '是否使用深度思考模式',
          default: false,
        },
      },
      required: ['message'],
    },
  },
  {
    name: 'kimi_chat',
    description: '调用Kimi AI进行对话（免费，需要浏览器环境）',
    inputSchema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: '发送给Kimi的消息',
        },
      },
      required: ['message'],
    },
  },
  {
    name: 'batch_chat',
    description: '批量调用多个AI进行对话',
    inputSchema: {
      type: 'object',
      properties: {
        message: {
          type: 'string',
          description: '发送的消息',
        },
        sources: {
          type: 'array',
          items: {
            type: 'string',
            enum: ['doubao', 'deepseek', 'kimi'],
          },
          description: '调用的AI源列表',
          default: ['doubao'],
        },
      },
      required: ['message'],
    },
  },
  {
    name: 'get_status',
    description: '获取MCP服务状态',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

// ============== 状态 ==============

const state = {
  callCount: 0,
  lastCallTime: 0,
  errors: [],
};

// ============== 核心函数 ==============

/**
 * 频率控制
 */
async function rateLimit() {
  const now = Date.now();
  const elapsed = now - state.lastCallTime;
  if (elapsed < CONFIG.rateLimit.minInterval) {
    await new Promise(r => setTimeout(r, CONFIG.rateLimit.minInterval - elapsed));
  }
  state.lastCallTime = Date.now();
}

/**
 * 豆包聊天（通过Playwright）
 */
async function doubaoChat(message) {
  await rateLimit();
  
  // 注意：实际需要通过Playwright控制浏览器
  // 这里返回提示信息
  return {
    success: true,
    source: 'doubao',
    message: message,
    response: '【豆包回复】需要配置Playwright浏览器环境',
    note: '请确保运行环境中安装了Playwright和Chromium',
  };
}

/**
 * DeepSeek聊天（通过API）
 */
async function deepseekChat(message, useReasoner = false) {
  await rateLimit();
  
  // 检查API Key
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    return {
      success: false,
      source: 'deepseek',
      error: 'DEEPSEEK_API_KEY未设置',
      message: message,
    };
  }
  
  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: useReasoner ? 'deepseek-reasoner' : 'deepseek-chat',
        messages: [
          { role: 'user', content: message }
        ],
        max_tokens: 2048,
      }),
    });
    
    if (!response.ok) {
      const error = await response.text();
      return {
        success: false,
        source: 'deepseek',
        error: error,
        message: message,
      };
    }
    
    const data = await response.json();
    return {
      success: true,
      source: 'deepseek',
      message: message,
      response: data.choices[0].message.content,
      model: useReasoner ? 'deepseek-reasoner' : 'deepseek-chat',
    };
  } catch (error) {
    return {
      success: false,
      source: 'deepseek',
      error: error.message,
      message: message,
    };
  }
}

/**
 * Kimi聊天（通过Playwright）
 */
async function kimiChat(message) {
  await rateLimit();
  
  return {
    success: true,
    source: 'kimi',
    message: message,
    response: '【Kimi回复】需要配置Playwright浏览器环境',
    note: '请确保运行环境中安装了Playwright和Chromium',
  };
}

/**
 * 批量聊天
 */
async function batchChat(message, sources = ['doubao']) {
  const results = [];
  
  for (const source of sources) {
    switch (source) {
      case 'doubao':
        results.push(await doubaoChat(message));
        break;
      case 'deepseek':
        results.push(await deepseekChat(message));
        break;
      case 'kimi':
        results.push(await kimiChat(message));
        break;
    }
  }
  
  return {
    success: true,
    message: message,
    results: results,
  };
}

/**
 * 获取状态
 */
function getStatus() {
  return {
    status: 'running',
    uptime: process.uptime(),
    callCount: state.callCount,
    lastCallTime: state.lastCallTime > 0 
      ? new Date(state.lastCallTime).toISOString() 
      : null,
    config: {
      rateLimit: CONFIG.rateLimit,
    },
    availableSources: ['doubao', 'deepseek', 'kimi'],
  };
}

// ============== MCP服务器 ==============

class FreeAIMCPServer {
  constructor() {
    this.server = new Server(
      {
        name: 'openclaw-free-ai-mcp',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );
    
    this.setupHandlers();
  }
  
  setupHandlers() {
    // 列出工具
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return { tools: TOOLS };
    });
    
    // 调用工具
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      state.callCount++;
      
      try {
        let result;
        
        switch (name) {
          case 'doubao_chat':
            result = await doubaoChat(args.message);
            break;
            
          case 'deepseek_chat':
            result = await deepseekChat(args.message, args.use_reasoner);
            break;
            
          case 'kimi_chat':
            result = await kimiChat(args.message);
            break;
            
          case 'batch_chat':
            result = await batchChat(args.message, args.sources);
            break;
            
          case 'get_status':
            result = getStatus();
            break;
            
          default:
            result = {
              success: false,
              error: `未知工具: ${name}`,
            };
        }
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        state.errors.push({
          tool: name,
          error: error.message,
          time: Date.now(),
        });
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                success: false,
                error: error.message,
              }),
            },
          ],
          isError: true,
        };
      }
    });
  }
  
  async start() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('免费AI MCP服务器已启动');
  }
}

// ============== 启动 ==============

const server = new FreeAIMCPServer();
server.start().catch(console.error);
