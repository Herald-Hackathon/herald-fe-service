import { useAccount, useReadContract } from "wagmi";
import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";

interface EstimatedProfit {
	profitUsdc: bigint;
	currentPrice: bigint;
	entryPrice: bigint;
}

export function useGetEstimatedProfit(positionId: number | null) {
	const { address: userAddress } = useAccount();
	const { data, isLoading, error, refetch } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getEstimatedProfit",
		args: positionId !== null ? [userAddress, BigInt(positionId)] : undefined,
		query: {
			enabled: positionId !== null,
		},
	});

	const result = data as [bigint, bigint, bigint] | undefined;
	const profit: EstimatedProfit | null = result
		? {
				profitUsdc: result[0],
				currentPrice: result[1],
				entryPrice: result[2],
			}
		: null;

	return { profit, isLoading, error, refetch };
}
