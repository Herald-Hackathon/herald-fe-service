# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start Vite dev server with HMR
pnpm build        # TypeScript check + Vite production build
pnpm lint         # Biome linter/formatter check
pnpm preview      # Preview production build locally
```

No test suite is configured. Linting is done via Biome (not ESLint).

## Environment Variables

Copy `.env.example` to `.env.local`:

- `VITE_REOWN_PROJECT_ID` — required for AppKit/wallet initialization
- `VITE_API_BASE_URL` — optional, defaults to `/api`

## Architecture

Herald AI is a **Hedera-focused leveraged trading platform** — a dashboard where users connect wallets, view real-time OHLCV charts, and open/close leveraged positions on HBAR-USDC.

### Routing

Two routes in [src/App.tsx](src/App.tsx) (React Router v7):

- `/` → `HomePage` — main trading dashboard
- `*` → `HeraldPage` — landing/fallback page

### State Management

Three Zustand stores in [src/stores/](src/stores/):

- `tradingStore` — selected pair, leverage direction, chart timeframe
- `priceStore` — real-time prices and candles (populated by WebSocket)
- `uiStore` — placeholder for future UI state

Server state (API data) is managed by **TanStack React Query** with 30s stale time, 2 retries, no refetch on window focus.

### Data Flow

1. User connects wallet → AppKit → Hedera Mainnet/Testnet (EVM or Native)
2. Trading pair selection → `tradingStore`
3. OHLCV/price data → `usePriceData` / `useOhlcv` hooks → React Query → GeckoTerminal REST API
4. Real-time price updates → `WebSocketClient` → `priceStore`
5. Chart → `lightweight-charts` consuming candles from `priceStore`
6. Trade form state → `useTradeForm` hook; position summary calculates fees
7. Dashboard layout (resizable grid) → `react-grid-layout`, persisted to localStorage

### API Layer

Centralized in [src/services/api/](src/services/api/):

- `core/http-client.ts` — Axios instance (15s timeout, interceptors)
- `core/request.ts` — typed `get`, `post`, `put`, `del` helpers
- `endpoints/gecko-terminal.ts` — fetches OHLCV from GeckoTerminal
- `endpoints/pairs.ts` — trading pair endpoints

WebSocket client in [src/services/ws/WebSocketClient.ts](src/services/ws/WebSocketClient.ts).

### Wallet Integration

Configured in [src/lib/appkit.ts](src/lib/appkit.ts) via `@reown/appkit`:

- EVM adapter: `@reown/appkit-adapter-wagmi`
- Hedera native adapter: `@hashgraph/hedera-wallet-connect`
- Networks: Hedera Mainnet (chain 295), Testnet (chain 296)

### Key Constants

- [src/constants/pairs.ts](src/constants/pairs.ts) — currently only `HBAR-USDC`
- [src/constants/pools.ts](src/constants/pools.ts) — SaucerSwap V2 pool address for GeckoTerminal
- [src/constants/trading.ts](src/constants/trading.ts) — leverage presets (0–10x), fee rates (platform 0.1%, trading 0.05%, hourly borrow 0.005%)

### Styling

Tailwind CSS v4 with a dark-theme CSS variable system defined in [src/index.css](src/index.css). Custom variables: `--bg-primary/secondary/tertiary`, `--text-*`, `--accent`, `--green`, `--red`. Use the `cn()` utility from [src/utils/cn.ts](src/utils/cn.ts) for conditional class merging.

### Code Style

Biome enforces: tab indentation, double quotes, organized imports. Run `pnpm lint` before committing. Path aliases: `@/` maps to `src/`.
