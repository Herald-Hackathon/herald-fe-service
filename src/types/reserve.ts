import type { SymbolTokenType } from "@/constants";

export interface ReserveOverview {
	symbol: SymbolTokenType;
	token_address: string;
	max_ltv: number;
	liquidation_threshold: number;
	liquidation_bonus: number;
	max_leverage: number;
}
