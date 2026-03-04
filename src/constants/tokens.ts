import type { Token } from "@/types";

const isMainnet = import.meta.env.VITE_HEDERA_NETWORK === "mainnet";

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
		address: isMainnet
			? "0x000000000000000000000000000000000006f89a"
			: "0x0000000000000000000000000000000000001549",
		decimals: 6,
		logoUrl: "/images/usdc.png",
	},
	HBARX: {
		symbol: "HBARX",
		name: "HBARX",
		address: isMainnet
			? "0x00000000000000000000000000000000000cba44"
			: "0x0000000000000000000000000000000000220ced",
		decimals: 8,
		logoUrl: "/images/hbarx.png",
	},
	WETH: {
		symbol: "WETH",
		name: "Wrapped Ether",
		address: "0xca367694cdac8f152e33683bb36cc9d6a73f1ef2",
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
