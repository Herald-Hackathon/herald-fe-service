import type { TradePair } from "@/types";
import { TOKENS } from "./tokens";

export const TRADING_PAIRS: TradePair[] = [
	{
		id: "HBAR-USDC",
		baseToken: TOKENS.HBAR,
		quoteToken: TOKENS.USDC,
		maxLeverage: 10,
		minDeposit: 10,
	},
	{
		id: "WETH-USDC",
		baseToken: TOKENS.WETH,
		quoteToken: TOKENS.USDC,
		maxLeverage: 10,
		minDeposit: 10,
		isComingSoon: true,
	},
	{
		id: "WETH-HBAR",
		baseToken: TOKENS.WETH,
		quoteToken: TOKENS.HBAR,
		maxLeverage: 10,
		minDeposit: 10,
		isComingSoon: true,
	},
];

export const DEFAULT_PAIR = TRADING_PAIRS[0];

export const TRADINGVIEW_SYMBOLS: Record<string, string> = {
	"HBAR-USDC": "BINANCE:HBARUSDC",
};
