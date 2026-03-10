import {
	fetchTickerTokens,
	type TickerToken,
} from "@/services/api/endpoints/ticker";
import { useQuery } from "@tanstack/react-query";

export function useTickerData() {
	return useQuery<TickerToken[]>({
		queryKey: ["ticker-tokens"],
		queryFn: fetchTickerTokens,
		staleTime: 600_000,
		refetchInterval: 600_000,
	});
}
