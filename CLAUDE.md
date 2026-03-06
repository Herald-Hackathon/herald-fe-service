# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start Vite dev server with HMR
pnpm build        # TypeScript check + Vite production build
pnpm lint         # ESLint check
pnpm format       # Prettier format all files
pnpm format:check # Prettier check formatting
pnpm preview      # Preview production build locally
```

No test suite is configured. Linting is done via ESLint (with TypeScript, react-hooks, react-refresh plugins). Formatting via Prettier.

## Environment Variables

Copy `.env.example` to `.env.local`:

- `VITE_REOWN_PROJECT_ID` — required for AppKit/wallet initialization
- `VITE_API_BASE_URL` — optional, defaults to `/api`
- `VITE_HEDERA_NETWORK` — `"mainnet"` or `"testnet"`

## Architecture

Herald AI is a **Hedera-focused leveraged trading platform** — a dashboard where users connect wallets, view real-time OHLCV charts, and open/close leveraged positions on HBAR-USDC via smart contracts.

### Routing

Four routes in [src/App.tsx](src/App.tsx) (React Router v7):

- `/` → `HomePage` — main trading dashboard
- `/terms` → `TermsOfUsePage`
- `/privacy` → `PrivacyPolicyPage`
- `*` → `HeraldPage` — landing/fallback page

All routes wrapped in `Layout` component.

### State Management

Three Zustand stores in [src/stores/](src/stores/):

- `tradingStore` — selected pair, leverage direction, chart timeframe
- `priceStore` — real-time prices and candles (populated by WebSocket)
- `uiStore` — placeholder for future UI state

Server state (API data) is managed by **TanStack React Query** with 30s stale time, 2 retries, no refetch on window focus.

### Data Flow

1. User connects wallet → AppKit (Wagmi + ethers) → Hedera Mainnet/Testnet
2. Trading pair selection → `tradingStore`
3. OHLCV/price data → `usePriceData` hook → React Query → SaucerSwap REST API
4. Real-time updates → `useHeraldWebSocket` hook → position updates via WebSocket
5. Chart → `lightweight-charts` consuming candles from `priceStore`
6. Trade form → `useTradeForm` hook; position preview via `useGetPositionPreview` (contract call)
7. Open/close positions → `useLeveragedTrading` hook → smart contract interactions
8. Dashboard layout (resizable grid) → `react-grid-layout`, persisted to localStorage

### API Layer

Centralized in [src/services/api/](src/services/api/):

- `core/http-client.ts` — Axios instance (15s timeout, interceptors)
- `core/request.ts` — typed `get`, `post`, `put`, `del` helpers
- `core/error-handler.ts` — centralized error handling
- `config.ts` — API_BASE_URL, WebSocket URL helpers
- `endpoints/saucerswap.ts` — fetches OHLCV from SaucerSwap API
- `endpoints/pairs.ts` — trading pair endpoints
- `endpoints/account.ts` — Hedera Mirror Node account info
- `endpoints/position.ts` — user positions (with pagination)
- `endpoints/reserve.ts` — reserve overview data

WebSocket client in [src/services/ws/WebSocketClient.ts](src/services/ws/WebSocketClient.ts) — auto-reconnect (3s interval, max 10 attempts), message type subscription system.

### Smart Contract Integration

Contract ABIs in [src/constants/abis/](src/constants/abis/):

- `leveragedTrading.ts` — main trading contract (open/close long/short, position preview, max leverage, estimated profit)
- `usdc.ts` — USDC token ABI (approve, allowance)

Contract addresses in [src/constants/contracts.ts](src/constants/contracts.ts). Interactions via Wagmi hooks in:

- `useLeveragedTrading` — open/close long/short positions, token approvals
- `useGetPositionPreview` — preview position before opening
- `useGetMaxLeverage` — max leverage per direction/margin type
- `useGetEstimatedProfit` — P&L estimation for positions

### Wallet Integration

Configured in [src/lib/appkit.ts](src/lib/appkit.ts) via `@reown/appkit`:

- EVM adapter: `@reown/appkit-adapter-wagmi`
- Hedera native adapter: `@hashgraph/hedera-wallet-connect`
- Networks: Hedera Mainnet (chain 295) or Testnet (chain 296) based on `VITE_HEDERA_NETWORK`
- Supported wallets: MetaMask, HashPack

### Component Structure

- `components/chart/` — TradingViewChart, ChartContainer, PriceInfoBar, PairSelector
- `components/trade/` — TradePanel, DirectionTabs, DepositTokenSelect, DepositAmountInput, LeverageSlider, PositionSummary, SubmitButton
- `components/positions/` — PositionsContainer, PositionsTable, PositionRow, ClosePositionModal, PnlDisplay
- `components/layout/` — Layout, Header, Footer, WalletDropdown
- `components/ui/` — Button, Input, Select, Slider, Dialog, Tabs, Badge, Skeleton

### Key Constants

- [src/constants/pairs.ts](src/constants/pairs.ts) — HBAR-USDC (active), HBARX-HBAR, HBARX-WETH (coming soon)
- [src/constants/tokens.ts](src/constants/tokens.ts) — HBAR (decimals 8), USDC (decimals 6) with mainnet/testnet addresses
- [src/constants/pools.ts](src/constants/pools.ts) — SaucerSwap pool IDs, OHLCV limits per timeframe
- [src/constants/trading.ts](src/constants/trading.ts) — leverage presets (0–10x), max 1000x, chart timeframes, fee rates (platform 0.1%, trading 0.05%, hourly borrow 0.005%)
- [src/constants/hedera.ts](src/constants/hedera.ts) — network definitions and chain IDs

### Type Definitions

Located in [src/types/](src/types/):

- `trading.ts` — TradeDirection, ChartTimeframe, Token, TradePair, Candle, Position, PositionSummaryData
- `api.ts` — ApiResponse, WsMessage
- `herald-ws.ts` — HeraldWsMessage, PositionUpdatePayload
- `reserve.ts` — ReserveOverview
- `wallet.ts` — WalletState
- `account.ts` — AccountInfoHedera

### Utilities

- [src/utils/cn.ts](src/utils/cn.ts) — Tailwind class merging (clsx + tailwind-merge)
- [src/utils/format.ts](src/utils/format.ts) — formatAddress, formatPrice, formatPercent, formatUsd, formatTokenAmount, prettyNumber
- [src/utils/math.ts](src/utils/math.ts) — calculatePositionSize, calculatePnl, calculateLiquidationPrice, calculateFees

### Styling

Tailwind CSS v4 with `@tailwindcss/vite` plugin. Dark-theme CSS variable system defined in [src/index.css](src/index.css). Custom variables: `--bg-primary` (#131216), `--bg-secondary` (#1D1C1F), `--bg-tertiary` (#16213e), `--text-primary/secondary`, `--accent`, `--green` (#26a69a), `--red` (#ef5350). Use the `cn()` utility for conditional class merging.

### Code Style

ESLint + Prettier enforces: tab indentation, double quotes, semicolons, trailing commas. Run `pnpm lint` and `pnpm format:check` before committing.

**Path aliases** (configured in both vite.config.ts and tsconfig): `@/components`, `@/hooks`, `@/lib`, `@/types`, `@/utils`, `@/constants`, `@/pages`, `@/assets`, `@/stores`, `@/services`.

**React Compiler** is enabled via `babel-plugin-react-compiler` in Vite config.

### Key Tech Stack

- React 19 + TypeScript 5.9
- Vite 7 + Tailwind CSS v4
- Wagmi + viem + ethers for blockchain interaction
- lightweight-charts for candlestick charts
- react-grid-layout for resizable dashboard
- sonner for toast notifications
- lucide-react for icons
- Radix UI for Dialog component
