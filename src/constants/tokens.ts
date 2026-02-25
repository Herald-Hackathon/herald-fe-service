import type { Token } from "@/types";

export const TOKENS: Record<string, Token> = {
	HBAR: {
		symbol: "HBAR",
		name: "Hedera",
		address: "0x0000000000000000000000000000000000000000",
		decimals: 8,
		logoUrl: "/tokens/hbar.svg",
	},
	USDC: {
		symbol: "USDC",
		name: "USD Coin",
		address: "0x0000000000000000000000000000000000000001",
		decimals: 6,
		logoUrl: "/tokens/usdc.svg",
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
