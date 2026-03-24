# OpenClaw 免费AI MCP服务器

> 通过MCP协议调用豆包、DeepSeek、Kimi等免费AI

**版本：** v1.0.0
**作者：** llw, 葵冥
**日期：** 2026-03-24

---

## 功能特性

- 🌐 **多AI支持** - 豆包、DeepSeek、Kimi等
- 🔄 **批量调用** - 同时调用多个AI源
- ⏱️ **频率控制** - 避免触发限制
- 🔒 **安全调用** - 通过MCP标准协议
- 🚀 **魔塔部署** - 一键部署到ModelScope

---

## 支持的AI

| AI | 状态 | 说明 |
|-----|------|------|
| 豆包 | ✅ | Browser自动化，免费 |
| DeepSeek | ✅ | API调用，需Key |
| Kimi | ✅ | Browser自动化，免费 |
| 智谱 | ⏳ | 计划中 |
| 讯飞星火 | ⏳ | 计划中 |

---

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/YOUR_USERNAME/openclaw-free-ai-mcp.git
cd openclaw-free-ai-mcp
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

```bash
# 创建.env文件
cat > .env << 'EOF'
DEEPSEEK_API_KEY=your-deepseek-api-key
EOF
```

### 4. 测试运行

```bash
npm test
```

### 5. 启动MCP服务器

```bash
npm start
```

---

## MCP工具

### doubao_chat
调用豆包AI进行对话。

```json
{
  "name": "doubao_chat",
  "arguments": {
    "message": "你好，请介绍一下自己"
  }
}
```

### deepseek_chat
调用DeepSeek AI进行对话。

```json
{
  "name": "deepseek_chat",
  "arguments": {
    "message": "你好，请介绍一下自己",
    "use_reasoner": false
  }
}
```

### kimi_chat
调用Kimi AI进行对话。

```json
{
  "name": "kimi_chat",
  "arguments": {
    "message": "你好，请介绍一下自己"
  }
}
```

### batch_chat
批量调用多个AI。

```json
{
  "name": "batch_chat",
  "arguments": {
    "message": "你好",
    "sources": ["doubao", "deepseek", "kimi"]
  }
}
```

### get_status
获取服务状态。

```json
{
  "name": "get_status",
  "arguments": {}
}
```

---

## 部署到GitHub

### 1. 创建GitHub仓库

```bash
# 在GitHub上创建新仓库
# 仓库名: openclaw-free-ai-mcp
```

### 2. 推送代码

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/openclaw-free-ai-mcp.git
git push -u origin main
```

### 3. 发布版本

```bash
# 在GitHub上创建Release
# 版本号: v1.0.0
```

---

## 在ModelScope魔塔上部署

### 1. 进入MCP部署服务

访问: https://www.modelscope.cn/mcp

### 2. 新建部署

点击「新建部署」按钮

### 3. 填写配置

```
MCP服务名称: openclaw-free-ai
MCP仓库地址: https://github.com/YOUR_USERNAME/openclaw-free-ai-mcp
计算资源: CPU (免费)
```

### 4. 等待部署完成

部署成功后，你会获得一个MCP服务端点。

### 5. 在OpenClaw中配置

在OpenClaw配置中添加MCP服务端点。

---

## 本地开发

### 使用Playwright（豆包/Kimi）

```bash
# 安装Playwright
npm install playwright
npx playwright install chromium
```

### 使用API（DeepSeek）

```bash
# 设置API Key
export DEEPSEEK_API_KEY=your-key
```

---

## 项目结构

```
openclaw-free-ai-mcp/
├── package.json          # 项目配置
├── README.md             # 本文件
├── LICENSE               # MIT许可证
├── src/
│   └── index.js         # 主服务器代码
├── test.js              # 测试脚本
└── .env.example         # 环境变量示例
```

---

## API响应格式

```json
{
  "success": true,
  "source": "deepseek",
  "message": "原始问题",
  "response": "AI回复内容",
  "model": "deepseek-chat",
  "timestamp": "2026-03-24T05:00:00.000Z"
}
```

---

## 常见问题

### Q: DeepSeek API返回"Insufficient Balance"
A: 账户余额不足，需要充值或等待免费额度刷新。

### Q: 豆包/Kimi调用失败
A: 需要配置Playwright浏览器环境。

### Q: 频率限制
A: 默认3秒间隔，可通过CONFIG.rateLimit.minInterval调整。

---

## 许可证

MIT License

---

## 更新日志

### v1.0.0 (2026-03-24)
- 初始版本
- 支持豆包、DeepSeek、Kimi
- 支持批量调用
- 支持MCP标准协议

---

*用爱发电，用AI养AI*
