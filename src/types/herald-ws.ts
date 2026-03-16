export interface HeraldWsMessage<T = unknown> {
	event: string;
	data: T;
}

export type PositionUpdateType = "opened" | "closed" | "liquidated";

export interface PositionUpdatePayload {
	type: PositionUpdateType;
	position_id: string;
	user: string;
}

export interface SaucerswapPricePayload {
	token_id: string;
	asset: string;
	price_usd: number;
}

export interface ConversionRateItem {
	avg: number;
	open: number;
	high: number;
	low: number;
	close: number;
	liquidity: string;
	liquidityUsd: string;
	tvl: string;
	tvlUsd: string;
	volume: string;
	volumeUsd: string;
	poolId: number;
	startTimestampSeconds: number;
	timestampSeconds: number;
}

export interface PoolConversionRatesPayload {
	pool_id: string;
	data: ConversionRateItem[];
}

export interface EstimatedProfitItem {
	position_id: string;
	realized_profit_usdc: string;
	current_price: string;
}

export type EstimatedProfitPayload = EstimatedProfitItem[];