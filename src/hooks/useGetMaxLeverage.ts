import { LEVERAGE_MAX } from "@/constants";
import { VIEW_HELPER_ABI } from "@/constants/abis/viewHelper";
import { VIEW_HELPER_ADDRESS } from "@/constants/contracts";
import type { TradeDirection } from "@/types";
import { useEffect, useMemo, useRef } from "react";
import { parseUnits } from "viem";
import { useReadContract } from "wagmi";
import { useDebouncedValue } from "./useDebouncedValue";

function parseMaxLeverageBps(maxLeverageBps: bigint | undefined): number {
	if (maxLeverageBps === undefined || maxLeverageBps === 0n) return 1.01;
	const value = Math.floor((Number(maxLeverageBps) / 10000) * 100) / 100;
	return Math.min(value, LEVERAGE_MAX);
}

export function useGetMaxLeverageForAmount(
	depositAmount: string,
	direction: TradeDirection,
	isUSDCMargin: boolean,
) {
	const debouncedAmount = useDebouncedValue(depositAmount, 500);
	const amount = Number.parseFloat(debouncedAmount) || 0;
	const hasAmount = amount > 0;
	const decimals = isUSDCMargin ? 6 : 8;
	const marginAmountRaw = useMemo(() => {
		if (!hasAmount) return undefined;
		try {
			return parseUnits(debouncedAmount, decimals);
		} catch {
			return undefined;
		}
	}, [debouncedAmount, decimals, hasAmount]);

	const enabled = marginAmountRaw !== undefined;
	const isLong = direction === "long";

	const { data, isFetching } = useReadContract({
		address: VIEW_HELPER_ADDRESS,
		abi: VIEW_HELPER_ABI,
		functionName: "getMaxLeverageForAmount",
		args: enabled
			? [marginAmountRaw, isLong, isUSDCMargin]
			: undefined,
		query: {
			enabled,
			staleTime: 30_000,
			gcTime: 60_000,
			refetchOnWindowFocus: false,
			refetchOnMount: false,
		},
	});

	const maxLeverage = useMemo(
		() => parseMaxLeverageBps(data as bigint | undefined),
		[data],
	);

	// Keep previous max leverage while refetching to avoid resetting slider
	const prevMaxLeverageRef = useRef(maxLeverage);
	useEffect(() => {
		if (!isFetching && maxLeverage > 1) {
			prevMaxLeverageRef.current = maxLeverage;
		}
	}, [maxLeverage, isFetching]);

	const stableMaxLeverage = isFetching
		? prevMaxLeverageRef.current
		: maxLeverage;

	return { maxLeverage: stableMaxLeverage, hasAmount };
}
