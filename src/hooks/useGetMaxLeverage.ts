import { LEVERAGE_MAX } from "@/constants";
import { LEVERAGED_TRADING_ABI } from "@/constants/abis/leveragedTrading";
import { LEVERAGED_TRADING_ADDRESS } from "@/constants/contracts";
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
	const decimals = isUSDCMargin ? 6 : 8;
	const marginAmountRaw = useMemo(() => {
		if (amount <= 0) return undefined;
		try {
			return parseUnits(debouncedAmount, decimals);
		} catch {
			return undefined;
		}
	}, [debouncedAmount, amount, decimals]);

	const { data, ...rest } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getMaxLeverageForAmount",
		args:
			marginAmountRaw !== undefined
				? [marginAmountRaw, direction === "long", isUSDCMargin]
				: undefined,
	});

	const maxLeverage = useMemo(
		() => parseMaxLeverageBps(data as bigint | undefined),
		[data],
	);

	// Keep previous max leverage while refetching to avoid resetting slider
	const prevMaxLeverageRef = useRef(maxLeverage);
	useEffect(() => {
		if (!rest.isFetching && maxLeverage > 1) {
			prevMaxLeverageRef.current = maxLeverage;
		}
	}, [maxLeverage, rest.isFetching]);

	const stableMaxLeverage = rest.isFetching
		? prevMaxLeverageRef.current
		: maxLeverage;

	return { maxLeverage: stableMaxLeverage, hasAmount: amount > 0, ...rest };
}
