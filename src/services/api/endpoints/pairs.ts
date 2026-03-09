import { get } from "@/services/api/core/request";
import type { TradePair } from "@/types";
import { useQuery } from "@tanstack/react-query";

export async function getPairs(): Promise<TradePair[]> {
	return get<TradePair[]>("/pairs");
}

interface GetTokenPriceResponse {
	asset: string;
	price: string;
}

export function useGetTokenPrice(asset: string) {
	return useQuery({
		queryKey: ["getPrice", asset],
		queryFn: () =>
			get<GetTokenPriceResponse>("/public/oracle/price", {
				params: { asset: asset.toLowerCase() },
			}),
		enabled: !!asset,
		staleTime: 0,
	});
}
