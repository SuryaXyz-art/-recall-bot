# 🚀 Agent Surya - Multi-Chain AI Trading Bot

> **Advanced AI-powered trading agent for the Recall Network with multi-blockchain support and meme token detection**

## ✨ Features

- **🤖 AI-Powered Trading**: GPT-4 powered decision making with strategy analysis
- **⛓️ Multi-Chain Support**: Ethereum, Sepolia, Solana, Base, Arbitrum, Polygon
- **🎯 Meme Token Detection**: Automated analysis of trending tokens and opportunities
- **📊 Portfolio Tracking**: Real-time position monitoring and performance metrics
- **🛡️ Risk Management**: Built-in position limits and risk controls
- **📈 Strategy Engine**: Multi-strategy consensus with technical indicators
- **🔍 Market Analysis**: OHLCV data analysis and trading signals

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn
- OpenAI API key
- Recall Network API access

### Installation
```bash
# Clone the repository
git clone https://github.com/SuryaXyz-art/-recall-bot.git
cd recall-bot

# Install dependencies
npm install

# Set environment variables
cp .env.example .env
# Edit .env with your API keys
```

### Environment Setup
```bash
# Required
OPENAI_API_KEY=sk-...
RECALL_API_KEY=...
RECALL_API_URL=https://api.sandbox.competitions.recall.network

# Optional (for live trading)
MOCK_RECALL=1  # Set to 1 for testing, remove for live trading
```

### Running the Bot
```bash
# Development mode
npm run dev

# Build for production
npm run build
npm start
```

## 🎯 Usage Examples

### Basic Trading
```
"Buy $100 worth of WETH on base"
"Swap 50 USDC to SOL on solana"
"On sepolia, trade 10 test WETH for test USDC"
```

### Advanced Features
```
"Check if this token is trending: 0x..."
"Show my portfolio performance"
"Analyze market data for trading signals"
```

## 🛠️ Tools & Capabilities

### 1. Recall Trade Tool
- Execute trades across multiple chains
- Support for testnet and mainnet
- Mock mode for safe testing

### 2. Strategy Advisor
- Multi-strategy consensus analysis
- Technical indicators (SMA, EMA, RSI, Bollinger Bands)
- Market signal generation

### 3. Meme Token Detector
- Trending token identification
- Risk assessment (low/medium/high)
- Market cap and liquidity analysis

### 4. Portfolio Tracker
- Position monitoring across chains
- Performance metrics and P&L
- Risk metrics (Sharpe ratio, drawdown)

## 📊 Supported Chains & Tokens

| Chain | Primary Tokens | DEX Support |
|-------|----------------|-------------|
| Ethereum | USDC, WETH, WBTC | Uniswap V3 |
| Sepolia | Test tokens | Testnet |
| Solana | SOL, USDC | Raydium |
| Base | USDC, WETH | Baseswap |
| Arbitrum | USDC, WETH | Uniswap V3 |
| Polygon | USDC, WETH | QuickSwap |

## 🧪 Testing

### Mock Mode
```bash
MOCK_RECALL=1 npm run dev
```
- Simulates trades without network calls
- Safe for development and testing
- Returns mock responses with timestamps

### Strategy Testing
```bash
npx tsx scripts/mock-trade.ts
```
- Test individual tools
- Validate strategy logic
- Debug trading flows

## 🏗️ Architecture

```
src/
├── mastra/
│   ├── agents/          # Trading agent logic
│   ├── tools/           # Trading tools and utilities
│   └── workflows/       # Multi-step trading flows
├── strategies/           # Technical analysis strategies
├── wallets/             # Multi-chain wallet support
└── index.ts             # Main application entry
```

## 🔧 Configuration

### Trading Parameters
- **Max Position Size**: 5% of portfolio
- **Risk Tolerance**: Configurable per chain
- **Gas Optimization**: Automatic chain selection
- **Slippage Protection**: Built-in limits

### Strategy Settings
- **Consensus Threshold**: 2+ strategies must agree
- **Indicator Periods**: Configurable SMA/EMA periods
- **RSI Bounds**: 30/70 overbought/oversold
- **Bollinger Bands**: 20-period, 2x standard deviation

## 🚨 Risk Management

- **Position Limits**: Maximum 5% per trade
- **Chain Exposure**: Maximum 30% per blockchain
- **Daily Loss Limits**: Configurable portfolio protection
- **Emergency Stops**: Automatic halt on extreme losses

## 📈 Performance Metrics

- **Total Return**: Portfolio performance tracking
- **Sharpe Ratio**: Risk-adjusted returns
- **Maximum Drawdown**: Worst-case loss scenarios
- **Win Rate**: Successful trade percentage
- **Profit Factor**: Gain/loss ratio

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## ⚠️ Disclaimer

**This software is for educational and research purposes only. Use at your own risk.**

- Trading cryptocurrencies involves substantial risk
- Past performance does not guarantee future results
- Always test thoroughly before using real funds
- Never invest more than you can afford to lose

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/SuryaXyz-art/-recall-bot/issues)
- **Documentation**: [Recall Network Docs](https://docs.recall.network)
- **Community**: [Recall Discord](https://discord.gg/recall)

---

**🚀 Agent Surya - Where AI Meets Multi-Chain Trading**

Built with ❤️ for the Recall Network community
