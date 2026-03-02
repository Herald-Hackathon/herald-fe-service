import { useQuery } from "@tanstack/react-query";
import { OHLCV_LIMITS, POOL_IDS } from "@/constants/pools";
import { fetchOhlcv } from "@/services/api/endpoints/saucerswap";
import { useTradingStore } from "@/stores/tradingStore";
import type { Candle } from "@/types";

interface UseOhlcvOptions {
	pollingInterval?: number | false;
}

export function useOhlcv(options: UseOhlcvOptions = {}) {
	const { selectedPair, chartTimeframe } = useTradingStore();
	const poolId = POOL_IDS[selectedPair.id];
	const limit = OHLCV_LIMITS[chartTimeframe];

	return useQuery<Candle[]>({
		queryKey: ["ohlcv", selectedPair.id, chartTimeframe],
		queryFn: () => {
			if (poolId == null) {
				throw new Error(`No pool ID for pair ${selectedPair.id}`);
			}
			return fetchOhlcv(poolId, chartTimeframe, limit);
		},
		enabled: poolId != null,
		staleTime: 20_000,
		refetchInterval: options.pollingInterval || false,
	});
}
