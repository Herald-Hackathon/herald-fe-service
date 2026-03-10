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
	const loadingLabelRef = useRef<string>("");

	const {
		data: hash,
		writeContractAsync,
		isPending,
		error,
		reset,
	} = useWriteContract();

	const { isLoading: isConfirming, isSuccess, data: transactionReceipt, error: transactionError } = useWaitForTransactionReceipt({
		hash,
	});

	useEffect(() => {
		if (hash && toastIdRef.current !== null && loadingLabelRef.current) {
			toast.loading(loadingLabelRef.current, {
				id: toastIdRef.current,
				description: "Confirming transaction on-chain.",
			});
		}
	}, [hash]);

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
		if (error || transactionError) {
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: error?.message?.split("\n")[0] ?? transactionError?.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				toastIdRef.current = null;
			}
		}
	}, [error, transactionError]);

	const runWithErrorHandling = (promise: Promise<unknown>) => {
		return promise.catch((err) => {
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: err?.message?.split("\n")[0] ?? "An unexpected error occurred.",
				});
				toastIdRef.current = null;
			}
			reset();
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
		if (allowance < usdcAmountParsed) {
			if (toastIdRef.current !== null) {
				toast.dismiss(toastIdRef.current);
				toastIdRef.current = null;
			}
			loadingLabelRef.current = "Approving USDC…";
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
				reset();
				throw err;
			}
			if (toastIdRef.current !== null) {
				toast.dismiss(toastIdRef.current);
				toastIdRef.current = null;
			}
			loadingLabelRef.current = loadingLabel;
			toastIdRef.current = toast.loading(loadingLabel, {
				description: "Waiting for wallet approval.",
			});
		}
		await openFn();
	};

	const openLongWithUsdc = (usdcAmount: number, leverageMultiplier: number) => {
		const usdcAmountParsed = parseUnits(usdcAmount.toString(), TOKENS.USDC.decimals);
		const leverageMultiplierParsed = parseUnits(leverageMultiplier.toString(), 4);

		loadingLabelRef.current = "Opening long position…";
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
				gas: BigInt(8000000),
			});

		runWithErrorHandling(ensureUsdcAllowanceAndOpen(usdcAmount, openLong, "Opening long position…"));
	};

	const openLongWithHbar = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(marginAmount.toString(), TOKENS.HBAR.decimals);
		const leverageMultiplierParsed = parseUnits(leverageMultiplier.toString(), 4);

		loadingLabelRef.current = "Opening long position…";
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
				gas: BigInt(8000000),
			}),
		);
	};

	const openShortWithUsdc = (usdcAmount: number, leverageMultiplier: number) => {
		const usdcAmountParsed = parseUnits(usdcAmount.toString(), TOKENS.USDC.decimals);
		const leverageMultiplierParsed = parseUnits(leverageMultiplier.toString(), 4);

		loadingLabelRef.current = "Opening short position…";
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
				gas: BigInt(8000000),
			});

		runWithErrorHandling(ensureUsdcAllowanceAndOpen(usdcAmount, openShort, "Opening short position…"));
	};

	const openShortWithHbar = (marginAmount: number, leverageMultiplier: number) => {
		const marginAmountParsed = parseUnits(marginAmount.toString(), TOKENS.HBAR.decimals);
		const leverageMultiplierParsed = parseUnits(leverageMultiplier.toString(), 4);

		loadingLabelRef.current = "Opening short position…";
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
				gas: BigInt(8000000),
			}),
		);
	};

	const approve = (amount: number) => {
		loadingLabelRef.current = "Approving USDC…";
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

	const closePosition = (positionId: number) => {
		loadingLabelRef.current = "Closing position…";
		toastIdRef.current = toast.loading("Closing position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Position closed";

		return writeContractAsync({
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "closePosition",
			args: [BigInt(positionId)],
			gas: BigInt(8000000),
			// gas: BigInt(4000000),
		});
	};

	const claim = (positionId: number) => {
		loadingLabelRef.current = "Claiming…";
		toastIdRef.current = toast.loading("Claiming…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Claimed";

		runWithErrorHandling(
			writeContractAsync({
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "claim",
				args: [BigInt(positionId)],
				gas: BigInt(8000000),
			}),
		);
	};

	return {
		openLongWithUsdc,
		openLongWithHbar,
		openShortWithUsdc,
		openShortWithHbar,
		closePosition,
		claim,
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
