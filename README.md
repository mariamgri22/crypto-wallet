# Wallet Dashboard 

Next.js wallet dashboard with USDC deposit/withdraw, profit & loss tracking, and animated UI.

## Tech Stack
- Next.js (App Router)
- TypeScript
- Server Actions
- Tailwind CSS
- Framer Motion
- NumberFlow
- ethers.js
- Etherscan API

## Features
- Animated USDC balance
- Deposit / Withdraw via Server Actions
- Profit & Loss calculation
- Interactive profit graph (hover updates value)
- Server-side caching (per minute, per wallet)
- Motion-based UI animations



## Env
```env
NEXT_PUBLIC_RPC_URL
NEXT_PUBLIC_CHAIN_ID
NEXT_PUBLIC_USDC_CONTRACT
NEXT_PUBLIC_ETHERSCAN_API_KEY
NEXT_PUBLIC_ETHERSCAN_BASE_URL
WALLET_PRIVATE_KEY
CACHE_TTL_SECONDS
```

## Setup

```bash
npm install
npm run dev
```

or simply

```bash
docker compose up --build
```


