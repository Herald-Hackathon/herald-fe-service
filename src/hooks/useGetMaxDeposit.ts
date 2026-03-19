import { VIEW_HELPER_ABI } from "@/constants/abis/viewHelper";
import { VIEW_HELPER_ADDRESS } from "@/constants/contracts";
import type { TradeDirection } from "@/types";
import { useMemo } from "react";
import { formatUnits } from "viem";
import { useReadContract } from "wagmi";
import { useDebouncedValue } from "./useDebouncedValue";

export function useGetMaxDeposit(
	leverage: number,
	direction: TradeDirection,
	isUSDCMargin: boolean,
) {
	const debouncedLeverage = useDebouncedValue(leverage, 500);
	const leverageBps = Math.round(debouncedLeverage * 10000);
	const decimals = isUSDCMargin ? 6 : 8;
	const enabled = leverageBps > 0;
	const isLong = direction === "long";

	const { data } = useReadContract({
		address: VIEW_HELPER_ADDRESS,
		abi: VIEW_HELPER_ABI,
		functionName: "getMaxDepositForLeverage",
		args: enabled
			? [BigInt(leverageBps), isLong, isUSDCMargin]
			: undefined,
		query: {
			enabled,
			staleTime: 30_000,
			gcTime: 60_000,
			refetchOnWindowFocus: false,
			refetchOnMount: false,
		},
	});

	const maxDeposit = useMemo(() => {
		if (data === undefined) return undefined;
		return Number(formatUnits(data as bigint, decimals));
	}, [data, decimals]);

	return { maxDeposit };
}
