import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseUnits } from "viem";
import { toast } from "sonner";
import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS, USDC_ADDRESS } from "@/constants";
import { USDC_ABI } from "@/constants/abis/usdc";

export function useLeveragedTrading() {
	const queryClient = useQueryClient();
	const toastIdRef = useRef<string | number | null>(null);
	const successLabelRef = useRef<string>("Transaction confirmed");

	const {
		data: hash,
		writeContractAsync,
		isPending,
		error,
		reset,
	} = useWriteContract();

	const { isLoading: isConfirming, isSuccess, data: transactionReceipt } = useWaitForTransactionReceipt({
		hash,
	});

	useEffect(() => {
		if (transactionReceipt) {
			if (toastIdRef.current !== null) {
				toast.success(successLabelRef.current, {
					id: toastIdRef.current,
					description: "Transaction confirmed on-chain.",
				});
				toastIdRef.current = null;
			}
			queryClient.invalidateQueries({ queryKey: ["getPositions"] });
		}
	}, [transactionReceipt, queryClient]);

	useEffect(() => {
		if (error) {
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: error.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				toastIdRef.current = null;
			}
		}
	}, [error]);

	const openLong = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(marginAmount.toString(), 8);
		const leverageMultiplierParsed = BigInt(10000 * leverageMultiplier);

		toastIdRef.current = toast.loading("Opening long position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Long position opened";

		writeContractAsync({
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "openLongWithHbar",
			args: [marginAmountParsed, leverageMultiplierParsed],
			value: parseUnits(marginAmount.toString(), 18),
			gas: BigInt(4000000),
		}).catch((err) => {
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: err?.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				toastIdRef.current = null;
			}
		});
	};

	const openShort = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(marginAmount.toString(), 8);
		const leverageMultiplierParsed = BigInt(10000 * leverageMultiplier);

		toastIdRef.current = toast.loading("Opening short position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Short position opened";

		writeContractAsync({
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "openShortWithHbar",
			args: [marginAmountParsed, leverageMultiplierParsed],
			value: parseUnits(marginAmount.toString(), 18),
			gas: BigInt(4000000),
		}).catch((err) => {
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: err?.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				toastIdRef.current = null;
			}
		});
	};

	const approve = (amount: number) => {
		toastIdRef.current = toast.loading("Approving USDC…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "USDC approved";

		writeContractAsync({
			address: USDC_ADDRESS,
			abi: USDC_ABI,
			functionName: "approve",
			args: [LEVERAGED_TRADING_ADDRESS, parseUnits(amount.toString(), 8)],
		}).catch((err) => {
			if (toastIdRef.current !== null) {
				toast.error("Approval failed", {
					id: toastIdRef.current,
					description: err?.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				toastIdRef.current = null;
			}
		});
	};

	const closeLong = (positionId: number) => {
		toastIdRef.current = toast.loading("Closing long position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Long position closed";

		return writeContractAsync({
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "closeLong",
			args: [BigInt(positionId)],
			// gas: BigInt(4000000),
		});
	};

	const closeShort = (positionId: number) => {
		toastIdRef.current = toast.loading("Closing short position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Short position closed";

		return writeContractAsync({
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "closeShort",
			args: [BigInt(positionId)],
			// gas: BigInt(4000000),
		});
	};

	return {
		openLong,
		openShort,
		closeLong,
		closeShort,
		hash,
		isPending,
		isConfirming,
		isSuccess,
		error,
		reset,
		approve,
	};
}
