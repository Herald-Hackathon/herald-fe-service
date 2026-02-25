import type { ChartTimeframe } from "@/types";

/** SaucerSwap pool IDs for each trading pair. */
export const POOL_IDS: Record<string, number> = {
	"HBAR-USDC": 9,
};

/** Default candle limit per timeframe. */
export const OHLCV_LIMITS: Record<ChartTimeframe, number> = {
	"5m": 300,
	"1h": 200,
	"1D": 365,
	"1W": 104,
};
