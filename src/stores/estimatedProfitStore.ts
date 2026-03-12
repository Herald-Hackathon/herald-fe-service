import { create } from "zustand";
import type { EstimatedProfitItem } from "@/types/herald-ws";
import { formatUnits } from "viem";
import { TOKENS } from "@/constants/tokens";

interface EstimatedProfitState {
	/** position_id -> { realizedProfitUsdc, currentPrice } */
	byPositionId: Record<string, { realizedProfitUsdc: number; currentPrice: number }>;
	setEstimatedProfits: (items: EstimatedProfitItem[]) => void;
}

export const useEstimatedProfitStore = create<EstimatedProfitState>((set) => ({
	byPositionId: {},
	setEstimatedProfits: (items) =>
		set((state) => {
			const next = { ...state.byPositionId };
			const usdcDecimals = TOKENS.USDC.decimals;
			items.forEach((item) => {
				const realizedProfitUsdc = Number(
					formatUnits(BigInt(item.realized_profit_usdc), usdcDecimals),
				);
				const currentPrice = Number(
					formatUnits(BigInt(item.current_price), 18),
				);
				next[item.position_id] = { realizedProfitUsdc, currentPrice };
			});
			return { byPositionId: next };
		}),
}));
