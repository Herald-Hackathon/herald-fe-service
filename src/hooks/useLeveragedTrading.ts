import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseUnits } from "viem";
import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";

export function useLeveragedTrading() {
	const {
		data: hash,
		writeContract,
		writeContractAsync,
		isPending,
		error,
		reset,
	} = useWriteContract();

	const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
		hash,
	});

	const openLong = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(
			marginAmount.toString(),
			8, // USDC decimals
		);
		const leverageMultiplierParsed = BigInt(leverageMultiplier);

		writeContractAsync({
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "openLong",
			args: [marginAmountParsed, leverageMultiplierParsed],
			value: 1000000000000000000n,
			gas: BigInt(4000000), // 4M gas
		}).then((data) => {
			console.log(data);
		}).catch((error) => {
			console.error(error);
		}).finally(() => {
			console.log("finally");
		});
	};

	const openShort = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(
			marginAmount.toString(),
			6, // USDC decimals
		);
		const leverageMultiplierParsed = BigInt(leverageMultiplier);

		writeContract({
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "openShort",
			args: [marginAmountParsed, leverageMultiplierParsed],
		});
	};

	return {
		openLong,
		openShort,
		hash,
		isPending,
		isConfirming,
		isSuccess,
		error,
		reset,
	};
}
