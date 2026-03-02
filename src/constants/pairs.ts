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
		id: "HBARX-HBAR",
		baseToken: TOKENS.HBARX,
		quoteToken: TOKENS.HBAR,
		maxLeverage: 10,
		minDeposit: 10,
		isComingSoon: true,
	},
	{
		id: "HBARX-WETH",
		baseToken: TOKENS.HBARX,
		quoteToken: TOKENS.WETH,
		maxLeverage: 10,
		minDeposit: 10,
		isComingSoon: true,
	},
];

export const DEFAULT_PAIR = TRADING_PAIRS[0];

export const TRADINGVIEW_SYMBOLS: Record<string, string> = {
	"HBAR-USDC": "BINANCE:HBARUSDC",
};
