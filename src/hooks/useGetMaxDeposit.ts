import { LEVERAGED_TRADING_ABI } from "@/constants/abis/leveragedTrading";
import { LEVERAGED_TRADING_ADDRESS } from "@/constants/contracts";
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

	const { data, ...rest } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getMaxDepositForLeverage",
		args:
			leverageBps > 0
				? [BigInt(leverageBps), direction === "long", isUSDCMargin]
				: undefined,
	});

	const maxDeposit = useMemo(() => {
		if (data === undefined) return undefined;
		return Number(formatUnits(data as bigint, decimals));
	}, [data, decimals]);

	return { maxDeposit, ...rest };
}
