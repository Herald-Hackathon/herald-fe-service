import { get } from "@/services/api/core/request";
import type { Candle, ChartTimeframe } from "@/types";

const INTERVAL_MAP: Record<ChartTimeframe, string> = {
	"5m": "FIVEMIN",
	"1h": "HOUR",
	"1D": "DAY",
	"1W": "WEEK",
};

/** Seconds per candle for each timeframe, used to compute the `from` param. */
const SECONDS_PER_CANDLE: Record<ChartTimeframe, number> = {
	"5m": 5 * 60,
	"1h": 60 * 60,
	"1D": 24 * 60 * 60,
	"1W": 7 * 24 * 60 * 60,
};

interface SaucerswapCandle {
	open: number;
	high: number;
	low: number;
	close: number;
	volume: string;
	volumeUsd: string;
	timestampSeconds: number;
}

interface SaucerswapOhlcvResponse {
	success: boolean;
	data: SaucerswapCandle[];
}

export async function fetchOhlcv(
	poolId: number,
	chartTimeframe?: ChartTimeframe,
	limit = 200,
): Promise<Candle[]> {
	const params: Record<string, unknown> = { inverted: true };

	if (chartTimeframe) {
		const interval = INTERVAL_MAP[chartTimeframe];
		const now = Math.floor(Date.now() / 1000);
		const from = now - limit * SECONDS_PER_CANDLE[chartTimeframe];
		params.from = from;
		params.to = now;
		params.interval = interval;
	}

	const response = await get<SaucerswapOhlcvResponse>(
		`/public/saucerswap/pools/${poolId}/conversion-rates`,
		{ params },
	);

	return response.data.map((c) => ({
		time: c.timestampSeconds,
		open: c.open,
		high: Math.max(c.high, c.low),
		low: Math.min(c.high, c.low),
		close: c.close,
		volume: Number(c.volumeUsd),
	}));
}
