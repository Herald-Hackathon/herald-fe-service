# Herald FE - APEX Hackathon

Hedera-focused leveraged trading platform. Users connect wallets, view real-time OHLCV charts, and open/close leveraged positions on HBAR-USDC via smart contracts.

## Tech Stack

- **Framework:** React 19 + TypeScript 5.9 + Vite 7
- **Styling:** Tailwind CSS v4 (dark theme with CSS variables)
- **State:** Zustand (client) + TanStack React Query (server)
- **Blockchain:** Wagmi + viem + ethers, Hedera Wallet Connect
- **Charts:** lightweight-charts (candlestick/OHLCV)
- **Layout:** react-grid-layout (resizable dashboard)
- **UI:** Radix UI, Lucide React, Sonner (toasts)
- **Compiler:** React Compiler via babel-plugin-react-compiler

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm

### Setup

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Start dev server
pnpm dev
```

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_REOWN_PROJECT_ID` | Yes | Reown (WalletConnect) project ID from [cloud.reown.com](https://cloud.reown.com) |
| `VITE_API_BASE_URL` | No | API base URL, defaults to `/api` |
| `VITE_HEDERA_NETWORK` | No | `mainnet` or `testnet` |
| `VITE_RPC_URL` | No | Custom RPC URL, defaults to Reown Cloud RPC |
| `VITE_LEVERAGED_TRADING_ADDRESS` | No | Leveraged trading contract address |
| `VITE_VIEW_HELPER_ADDRESS` | No | View helper contract address |
| `VITE_USDC_ADDRESS` | No | USDC token address |

## Scripts

```bash
pnpm dev            # Start Vite dev server with HMR
pnpm build          # TypeScript check + Vite production build
pnpm lint           # ESLint check
pnpm format         # Prettier format all files
pnpm format:check   # Prettier check formatting
pnpm preview        # Preview production build locally
```

## Project Structure

```
src/
├── assets/           # Images and static files
├── components/
│   ├── chart/        # TradingViewChart, PriceInfoBar, PairSelector
│   ├── landing/      # Landing page components
│   ├── layout/       # Layout, Header, Footer, WalletDropdown
│   ├── positions/    # PositionsTable, ClosePositionModal, PnlDisplay
│   ├── trade/        # TradePanel, LeverageSlider, SubmitButton
│   └── ui/           # Button, Input, Select, Dialog, Tabs, Badge, etc.
├── configs/          # App configuration
├── constants/
│   ├── abis/         # Smart contract ABIs
│   ├── contracts.ts  # Contract addresses
│   ├── hedera.ts     # Network definitions
│   ├── pairs.ts      # Trading pairs (HBAR-USDC, HBARX-HBAR, etc.)
│   ├── pools.ts      # SaucerSwap pool IDs
│   ├── tokens.ts     # Token definitions (HBAR, USDC)
│   └── trading.ts    # Leverage presets, timeframes, fee rates
├── hooks/            # Custom React hooks
├── lib/              # Library setup (AppKit, React Query)
├── pages/            # Route pages (home, landing, terms, privacy)
├── services/
│   ├── api/          # REST API layer (Axios, typed helpers)
│   └── ws/           # WebSocket client (auto-reconnect)
├── stores/           # Zustand stores (trading, price, UI)
├── types/            # TypeScript type definitions
└── utils/            # Formatting, math, class merging
```

### Path Aliases

Configured in both `vite.config.ts` and `tsconfig.json`:

`@/components`, `@/hooks`, `@/lib`, `@/types`, `@/utils`, `@/constants`, `@/pages`, `@/assets`, `@/stores`, `@/services`

## Architecture

### Routes

| Path | Page | Description |
|---|---|---|
| `/` | LandingPage | Landing page |
| `/app` | HomePage | Main trading dashboard |
| `/terms` | TermsOfUsePage | Terms of use |
| `/privacy` | PrivacyPolicyPage | Privacy policy |
| `*` | HeraldPage | Fallback page |

### Data Flow

1. **Wallet connection** - AppKit (Wagmi + ethers) connects to Hedera Mainnet/Testnet
2. **Price data** - `usePriceData` hook fetches OHLCV from SaucerSwap REST API via React Query
3. **Real-time updates** - `useHeraldWebSocket` hook receives position updates via WebSocket
4. **Chart rendering** - lightweight-charts consumes candles from `priceStore`
5. **Trade execution** - `useLeveragedTrading` hook interacts with smart contracts to open/close positions
6. **Position preview** - `useGetPositionPreview` simulates positions via contract read calls

### Wallet Support

Configured via `@reown/appkit` with Hedera Wallet Connect:

- **MetaMask** (EVM adapter via Wagmi)
- **HashPack** (Hedera native adapter)
- Networks: Hedera Mainnet (chain 295) / Testnet (chain 296)

## Deployment

The app is containerized with Docker and deployed via GitHub Actions CI/CD:

1. **Build** - `pnpm build` produces static assets in `dist/`
2. **Docker** - Image built from `Dockerfile`, served with `serve -s dist` on port 3000
3. **Registry** - Pushed to GitHub Container Registry (GHCR)
4. **Deploy** - SSH to remote server, pull image, restart via docker-compose

Branches:
- `dev` - deploys to testnet environment
- `mainnet` - deploys to mainnet environment

## Code Style

ESLint + Prettier with: tab indentation, double quotes, semicolons, trailing commas.

```bash
pnpm lint && pnpm format:check
```

From VarMeta with love!
