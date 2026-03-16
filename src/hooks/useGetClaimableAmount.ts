import { useAccount, useReadContract } from "wagmi";
import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";

interface ClaimableAmount {
	amount: bigint;
	token: `0x${string}`;
}

export function useGetClaimableAmount(positionId: number | null) {
	const { address: userAddress } = useAccount();
	const { data, isLoading, error, refetch } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getClaimableAmountForPosition",
		args:
			positionId !== null && userAddress
				? [userAddress, BigInt(positionId)]
				: undefined,
		query: {
			enabled: positionId !== null && !!userAddress,
		},
	});

	const result = data as [bigint, `0x${string}`] | undefined;
	const claimable: ClaimableAmount | null = result
		? {
				amount: result[0],
				token: result[1],
			}
		: null;

	return { claimable, isLoading, error, refetch };
}
