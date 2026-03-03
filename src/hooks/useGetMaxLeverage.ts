import { LEVERAGE_MAX } from "@/constants";
import { LEVERAGED_TRADING_ABI } from "@/constants/abis/leveragedTrading";
import { LEVERAGED_TRADING_ADDRESS } from "@/constants/contracts";
import type { TradeDirection } from "@/types";
import { useEffect, useMemo } from "react";
import { useReadContract } from "wagmi";

export function useGetMaxLeverage(direction: TradeDirection) {
	const { data: rawData, ...rest } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getMaxLeverage",
		args: [direction === "long"],
	});

	useEffect(() => {
		if (!rawData) return;
		const [maxLeverageBps, maxBorrowPerUnit, swapCostPerUnit] =
			rawData as [bigint, bigint, bigint];
		console.log("getMaxLeverage:", {
			maxLeverage: `${(Number(maxLeverageBps) / 10000).toFixed(4)}x`,
			maxBorrowPerUnit: `${(Number(maxBorrowPerUnit) / 1e3).toFixed(3)} % of collateral`,
			swapCostPerUnit: `${(Number(swapCostPerUnit) / 1e6).toFixed(6)} USDC`,
		});
	}, [rawData]);

	const maxLeverage = useMemo<number>(() => {
		if (!rawData) return 1;
		const [maxLeverageBps] = rawData as [bigint, bigint, bigint];
		const value = Math.floor((Number(maxLeverageBps) / 10000) * 100) / 100;
		return Math.min(value, LEVERAGE_MAX);
	}, [rawData]);

	return { maxLeverage, ...rest };
}
