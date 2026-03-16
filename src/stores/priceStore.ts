import { create } from "zustand";
import type { Candle } from "@/types";

interface PriceState {
	/** Latest SaucerSwap price per asset from WebSocket. */
	wsPrice: Record<string, number>;
	/** Latest candle tick per pair+timeframe key (from WebSocket). */
	lastCandle: Record<string, Candle>;

	setWsPrice: (asset: string, price: number) => void;
	setLastCandle: (key: string, candle: Candle) => void;
}

export const usePriceStore = create<PriceState>((set) => ({
	wsPrice: {},
	lastCandle: {},

	setWsPrice: (asset, price) =>
		set((state) => ({
			wsPrice: { ...state.wsPrice, [asset]: price },
		})),

	setLastCandle: (key, candle) =>
		set((state) => ({
			lastCandle: { ...state.lastCandle, [key]: candle },
		})),
}));
