import type { Token } from "@/types";

export const TOKENS: Record<string, Token> = {
	HBAR: {
		symbol: "HBAR",
		name: "Hedera",
		address: "0x0000000000000000000000000000000000000000",
		decimals: 8,
		logoUrl: "/images/hbar.png",
	},
	USDC: {
		symbol: "USDC",
		name: "USD Coin",
		address: "0x000000000000000000000000000000000006f89a",
		decimals: 6,
		logoUrl: "/images/usdc.png",
	},
	HBARX: {
		symbol: "HBARX",
		name: "HBARX",
		address: "0x00000000000000000000000000000000000cba44",
		decimals: 8,
		logoUrl: "/images/hbarx.png",
	},
	WETH: {
		symbol: "WETH",
		name: "Wrapped Ether",
		address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
		decimals: 18,
		logoUrl: "/images/weth.png",
	},
};

export const DEPOSIT_TOKENS = [TOKENS.USDC, TOKENS.HBAR];

export const SYMBOL_TOKENS_RESERVE = {
	USDC: "USDC",
	XSAUCE: "XSAUCE",
	KARATE: "KARATE",
	HBARX: "HBARX",
	SAUCE: "SAUCE",
	WHBAR: "WHBAR",
};

export const TOKEN_TO_TOKEN_RESERVE = {
	[TOKENS.HBAR.symbol]: SYMBOL_TOKENS_RESERVE.WHBAR,
	[TOKENS.USDC.symbol]: SYMBOL_TOKENS_RESERVE.USDC,
};

export type SymbolTokenType = keyof typeof SYMBOL_TOKENS_RESERVE;
