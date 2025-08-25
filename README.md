# Solana Real-time Transaction Indexer ⚡

A high-performance, real-time Solana blockchain indexer that streams live transaction data via Yellowstone gRPC and stores it in PostgreSQL for analytics and monitoring.

## 🎯 What It Does

**Stream live Solana blockchain data → Filter & Process → Store in Database → Real-time Analytics**

- **Real-time Data**: Live blockchain updates via Yellowstone gRPC
- **Smart Filtering**: Large transfers, DeFi activity, memos, failed transactions
- **Analytics Ready**: Structured PostgreSQL storage for insights
- **Production Scale**: Handles Solana's 2000+ TPS throughput

## 🚀 Features

- **Live Transaction Streaming**: Real-time Solana blockchain data via Yellowstone gRPC
- **Large Transfer Detection**: Automatically tracks SOL transfers above configurable threshold
- **DeFi Activity Monitoring**: Captures interactions with popular DeFi protocols
- **Memo Payment Tracking**: Extracts payment references from Memo program
- **Failed Transaction Analysis**: Stores failed transactions with error details
- **Account State Tracking**: Monitors account balance changes
- **Production Ready**: Error handling, reconnection logic, structured logging

## 📊 Database Schema

The indexer creates 6 optimized tables for blockchain analytics:

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `Transaction` | Core transaction data | signature, slot, fee, status, accountKeys |
| `LargeTransfer` | SOL transfers above threshold | fromAccount, toAccount, amountLamports |
| `Memo` | Payment references and notes | memo, programId |
| `DefiActivity` | DeFi protocol interactions | programId, instructionIdx, dataBase64 |
| `FailedTransaction` | Error analysis and debugging | error, logs |
| `AccountSnapshot` | Account state updates | pubkey, lamports, slotUpdated |

## 🛠️ Tech Stack

- **Runtime**: Node.js + TypeScript
- **Streaming**: Yellowstone gRPC (Solana's data pipeline)
- **Database**: PostgreSQL + Prisma ORM
- **Logging**: Pino (structured JSON logging)
- **Development**: Hot reload, Docker support

## 📋 Prerequisites

- **Node.js** 18+ 
- **Docker Desktop** (for PostgreSQL)
- **Yellowstone gRPC endpoint** (from Helius, Triton, or QuickNode)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd solana-indexer
npm install
```

### 2. Set Up Environment

Create a `.env` file:

```env
# Yellowstone gRPC endpoint (required)
GRPC_ENDPOINT="your-yellowstone-endpoint:10000"
GRPC_API_KEY="your-api-key-if-required"

# Database connection
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/solana_indexer?schema=public"

# Logging and thresholds
LOG_LEVEL="info"
MAX_RECONNECT_ATTEMPTS=5
LARGE_TRANSFER_LAMPORTS=100000000000  # 100 SOL in lamports
DEFI_PROGRAM_IDS="Raydium11111111111111111111111111111111,JUP2jxvCnVgMRpZ6E2wXQp3NRJQhFWdcCMyW2j2Z3sP"
```

### 3. Start PostgreSQL

```bash
docker compose up -d
```

### 4. Initialize Database

```bash
npm run prisma:generate
npm run db:push
```

### 5. Test Connections

```bash
npm run test:db        # Test database connection
npm run test:connection # Test gRPC connection (requires valid endpoint)
```

### 6. Start Indexing

```bash
npm run dev            # Development mode with hot reload
# or
npm run build && npm start  # Production mode
```

## 📁 Project Structure

```
solana-indexer/
├── src/
│   ├── index.ts              # Main indexer application
│   ├── config.ts             # Environment configuration
│   ├── logger.ts             # Logging setup
│   ├── database/
│   │   └── client.ts         # Prisma database client
│   └── scripts/
│       ├── test-connection.ts # gRPC connection test
│       └── test-db.ts        # Database connection test
├── prisma/
│   └── schema.prisma         # Database schema definition
├── package.json              # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── docker-compose.yml       # PostgreSQL container setup
└── .env                     # Environment variables
```

## 🔧 Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run compiled production build |
| `npm run db:push` | Push Prisma schema to database |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run test:db` | Test database connectivity |
| `npm run test:connection` | Test gRPC connectivity |

## 📈 Live Output Examples

### Slot Updates (Network Health)
```
[SLOT] 2025-08-25T17:18:13.539Z - Slot: 362152525 (Parent: 362152524)
```

### Whale Transfers
```
[TRANSFER] 2025-08-25T17:18:13.539Z
  From: 7xKXtg2C...QoQ9HD8i
  To:   9WzDXwBb...i4qRvKn3
  Amount: 150.5 SOL
```

### Payment Memos
```
[MEMO] 2025-08-25T17:18:13.539Z - Payment ID: TXN_12345
```

### DeFi Activity
```
[DEFI] 2025-08-25T17:18:13.539Z - Raydium Swap: 1000 USDC → 0.5 SOL
```

## 🎯 Use Cases

- **DeFi Analytics**: Track protocol volumes, arbitrage opportunities
- **Whale Watching**: Monitor large SOL movements in real-time
- **Payment Processing**: Memo-based payment confirmations
- **Compliance**: Suspicious activity detection and reporting
- **Research**: Network health monitoring and usage patterns

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GRPC_ENDPOINT` | Yellowstone gRPC endpoint | Required |
| `GRPC_API_KEY` | API key for gRPC provider | Optional |
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `LOG_LEVEL` | Logging level (debug/info/warn/error) | `info` |
| `LARGE_TRANSFER_LAMPORTS` | Threshold for large transfers | `100000000000` (100 SOL) |
| `MAX_RECONNECT_ATTEMPTS` | Max reconnection attempts | `5` |
| `DEFI_PROGRAM_IDS` | Comma-separated DeFi program IDs | Raydium, Jupiter |

### Customizing DeFi Tracking

Add program IDs to track specific DeFi protocols:

```env
DEFI_PROGRAM_IDS="Raydium11111111111111111111111111111111,JUP2jxvCnVgMRpZ6E2wXQp3NRJQhFWdcCMyW2j2Z3sP,Orca11111111111111111111111111111111"
```

## 🔍 Monitoring & Debugging

### Log Levels
- `debug`: Detailed transaction processing
- `info`: General operation status
- `warn`: Non-critical issues
- `error`: Critical errors

### Database Queries

#### Recent Large Transfers
```sql
SELECT * FROM "LargeTransfer" 
ORDER BY "createdAt" DESC 
LIMIT 10;
```

#### Failed Transactions
```sql
SELECT * FROM "FailedTransaction" 
ORDER BY "createdAt" DESC 
LIMIT 10;
```

#### DeFi Activity by Protocol
```sql
SELECT "programId", COUNT(*) as count 
FROM "DefiActivity" 
GROUP BY "programId" 
ORDER BY count DESC;
```

## 🚀 Production Deployment

### Docker Deployment
```bash
# Build and run with Docker
docker build -t solana-indexer .
docker run -d --env-file .env solana-indexer
```

### Environment Setup
- Use production PostgreSQL instance
- Configure proper logging levels
- Set up monitoring and alerting
- Implement data retention policies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - feel free to use for commercial projects!

## 🙏 Acknowledgments

- Built with ❤️ for the Solana ecosystem
- Inspired by the [Solana Real-time Transaction Indexer](https://github.com/praptisharma28/Solana-Real-time-Transaction-Indexer.git)
- Uses [Yellowstone gRPC](https://github.com/triton-one/yellowstone-grpc) for real-time data

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check the [Yellowstone gRPC documentation](https://docs.triton.one/)
- Review [Prisma documentation](https://www.prisma.io/docs/)

---

**Star this repo if it helped you build something cool! ⭐**
