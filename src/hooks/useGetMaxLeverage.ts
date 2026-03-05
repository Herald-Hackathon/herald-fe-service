import { LEVERAGE_MAX } from "@/constants";
import { LEVERAGED_TRADING_ABI } from "@/constants/abis/leveragedTrading";
import { LEVERAGED_TRADING_ADDRESS } from "@/constants/contracts";
import type { TradeDirection } from "@/types";
import { useEffect, useMemo } from "react";
import type { Abi } from "viem";
import { useReadContracts } from "wagmi";
import { useWallet } from "./useWallet";

function parseMaxLeverage(rawData: [bigint, bigint, bigint] | undefined): number {
	if (!rawData) return 1;
	const [maxLeverageBps] = rawData;
	const value = Math.floor((Number(maxLeverageBps) / 10000) * 100) / 100;
	return Math.min(value, LEVERAGE_MAX);
}

function getResult<T>(item: { result?: T; status: string } | undefined): T | undefined {
	return item?.status === "success" ? item.result : undefined;
}

export function useGetMaxLeverage(direction: TradeDirection, isUSDCMargin: boolean) {
	const { address } = useWallet();
	const isLong = direction === "long";

	const contracts = useMemo(() => {
		if (!address) return [];
		return [
			{
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "hasPosition",
				args: [address],
			},
			{
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "getMaxLeverage",
				args: [isLong, isUSDCMargin],
			},
			{
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "getMaxLeverageForUser",
				args: [address, isLong, isUSDCMargin],
			},
		];
	}, [address, isLong, isUSDCMargin]);

	// ABI type is loose; useReadContracts expects stricter Abi types
	const { data, ...rest } = useReadContracts({
		contracts: contracts as readonly { address: `0x${string}`; abi: Abi; functionName: string; args: readonly unknown[] }[],
		query: { enabled: contracts.length > 0 },
	});

	const hasPosition = getResult(data?.[0]) as boolean | undefined;
	const getMaxLeverageData = getResult(data?.[1]) as
		| [bigint, bigint, bigint]
		| undefined;
	const getMaxLeverageForUserData = getResult(data?.[2]) as
		| [bigint, bigint, bigint]
		| undefined;

	const rawData = hasPosition ? getMaxLeverageForUserData : getMaxLeverageData;

	useEffect(() => {
		if (!rawData) return;
		const [maxLeverageBps, maxBorrowPerUnit, swapCostPerUnit] = rawData;
		const source = hasPosition ? "getMaxLeverageForUser" : "getMaxLeverage";
		console.log(`${source}:`, {
			maxLeverage: `${(Number(maxLeverageBps) / 10000).toFixed(4)}x`,
			maxBorrowPerUnit: `${(Number(maxBorrowPerUnit) / 1e3).toFixed(3)} % of collateral`,
			swapCostPerUnit: `${(Number(swapCostPerUnit) / 1e6).toFixed(6)} USDC`,
		});
	}, [rawData, hasPosition]);

	const maxLeverage = useMemo(
		() => parseMaxLeverage(rawData),
		[rawData],
	);

	return { maxLeverage, ...rest };
}
