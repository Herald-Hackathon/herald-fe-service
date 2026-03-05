import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAccount, useConfig, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { readContract, waitForTransactionReceipt } from "@wagmi/core/actions";
import { parseUnits } from "viem";
import { toast } from "sonner";
import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS, USDC_ADDRESS } from "@/constants";
import { TOKENS } from "@/constants/tokens";
import { USDC_ABI } from "@/constants/abis/usdc";

export function useLeveragedTrading() {
	const config = useConfig();
	const { address } = useAccount();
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

	const runWithErrorHandling = (promise: Promise<unknown>) => {
		return promise.catch((err) => {
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: err?.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				toastIdRef.current = null;
			}
		});
	};

	const getUsdcAllowance = async (owner: `0x${string}`): Promise<bigint> => {
		const result = await readContract(config, {
			address: USDC_ADDRESS,
			abi: USDC_ABI,
			functionName: "allowance",
			args: [owner, LEVERAGED_TRADING_ADDRESS],
		});
		return result as bigint;
	};

	const ensureUsdcAllowanceAndOpen = async (
		usdcAmount: number,
		openFn: () => Promise<`0x${string}`>,
		loadingLabel: string,
	) => {
		if (!address) {
			toast.error("Wallet not connected");
			return;
		}
		const usdcAmountParsed = parseUnits(usdcAmount.toString(), TOKENS.USDC.decimals);
		const allowance = await getUsdcAllowance(address);
		// eslint-disable-next-line no-console -- testing allowance check
		console.log("[allowance check] allowance:", allowance, "usdcAmountParsed:", usdcAmountParsed.toString(), "needsApproval:", allowance < usdcAmountParsed);
		if (allowance < usdcAmountParsed) {
			if (toastIdRef.current !== null) {
				toast.dismiss(toastIdRef.current);
				toastIdRef.current = null;
			}
			toastIdRef.current = toast.loading("Approving USDC…", {
				description: "Waiting for wallet approval.",
			});
			successLabelRef.current = "USDC approved";
			try {
				const approveHash = await writeContractAsync({
					address: USDC_ADDRESS,
					abi: USDC_ABI,
					functionName: "approve",
					args: [LEVERAGED_TRADING_ADDRESS, usdcAmountParsed],
				});
				await waitForTransactionReceipt(config, { hash: approveHash });
			} catch (err) {
				if (toastIdRef.current !== null) {
					toast.dismiss(toastIdRef.current);
					toastIdRef.current = null;
				}
				toast.error("Approval failed", {
					description: (err as Error)?.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				throw err;
			}
			if (toastIdRef.current !== null) {
				toast.dismiss(toastIdRef.current);
				toastIdRef.current = null;
			}
			toastIdRef.current = toast.loading(loadingLabel, {
				description: "Waiting for wallet approval.",
			});
		}
		await openFn();
	};

	const openLongWithUsdc = (usdcAmount: number, leverageMultiplier: number) => {
		const usdcAmountParsed = parseUnits(usdcAmount.toString(), TOKENS.USDC.decimals);
		const leverageMultiplierParsed = BigInt(10000 * leverageMultiplier);

		toastIdRef.current = toast.loading("Opening long position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Long position opened";

		const openLong = () =>
			writeContractAsync({
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "openLongWithUsdc",
				args: [usdcAmountParsed, leverageMultiplierParsed],
			});

		runWithErrorHandling(ensureUsdcAllowanceAndOpen(usdcAmount, openLong, "Opening long position…"));
	};

	const openLongWithHbar = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(marginAmount.toString(), TOKENS.HBAR.decimals);
		const leverageMultiplierParsed = BigInt(10000 * leverageMultiplier);

		toastIdRef.current = toast.loading("Opening long position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Long position opened";

		runWithErrorHandling(
			writeContractAsync({
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "openLongWithHbar",
				args: [marginAmountParsed, leverageMultiplierParsed],
				value: parseUnits(marginAmount.toString(), 18),
			}),
		);
	};

	const openShortWithUsdc = (usdcAmount: number, leverageMultiplier: number) => {
		const usdcAmountParsed = parseUnits(usdcAmount.toString(), TOKENS.USDC.decimals);
		const leverageMultiplierParsed = BigInt(10000 * leverageMultiplier);

		toastIdRef.current = toast.loading("Opening short position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Short position opened";

		const openShort = () =>
			writeContractAsync({
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "openShortWithUsdc",
				args: [usdcAmountParsed, leverageMultiplierParsed],
			});

		runWithErrorHandling(ensureUsdcAllowanceAndOpen(usdcAmount, openShort, "Opening short position…"));
	};

	const openShortWithHbar = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(marginAmount.toString(), TOKENS.HBAR.decimals);
		const leverageMultiplierParsed = BigInt(10000 * leverageMultiplier);

		toastIdRef.current = toast.loading("Opening short position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Short position opened";

		runWithErrorHandling(
			writeContractAsync({
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "openShortWithHbar",
				args: [marginAmountParsed, leverageMultiplierParsed],
				value: parseUnits(marginAmount.toString(), 18),
				gas: BigInt(4000000),
			}),
		);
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
			args: [LEVERAGED_TRADING_ADDRESS, parseUnits(amount.toString(), TOKENS.USDC.decimals)],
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
		openLongWithUsdc,
		openLongWithHbar,
		openShortWithUsdc,
		openShortWithHbar,
		closeLong,
		closeShort,
		getUsdcAllowance,
		hash,
		isPending,
		isConfirming,
		isSuccess,
		error,
		reset,
		approve,
	};
}
