import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
	useAccount,
	useConfig,
	useWriteContract,
	useWaitForTransactionReceipt,
} from "wagmi";
import {
	readContract,
	simulateContract,
	waitForTransactionReceipt,
} from "@wagmi/core/actions";
import { parseUnits } from "viem";
import { toast } from "sonner";
import {
	LEVERAGED_TRADING_ABI,
	LEVERAGED_TRADING_ADDRESS,
	USDC_ADDRESS,
} from "@/constants";
import { TOKENS } from "@/constants/tokens";
import { USDC_ABI } from "@/constants/abis/usdc";
import { formatContractError, logContractError } from "@/utils/error";

export function useLeveragedTrading() {
	const config = useConfig();
	const { address } = useAccount();
	const queryClient = useQueryClient();
	const toastIdRef = useRef<string | number | null>(null);
	const successLabelRef = useRef<string>("Transaction confirmed");
	const loadingLabelRef = useRef<string>("");
	const skipNextReceiptRef = useRef(false);

	const {
		data: hash,
		writeContractAsync,
		isPending,
		error,
		reset,
	} = useWriteContract();

	const {
		isLoading: isConfirming,
		isSuccess,
		data: transactionReceipt,
		error: transactionError,
	} = useWaitForTransactionReceipt({
		hash,
	});

	useEffect(() => {
		if (hash && toastIdRef.current !== null && loadingLabelRef.current) {
			toast.loading(loadingLabelRef.current, {
				id: toastIdRef.current,
				description: "Confirming transaction.",
			});
		}
	}, [hash]);

	useEffect(() => {
		if (transactionReceipt) {
			if (skipNextReceiptRef.current) {
				skipNextReceiptRef.current = false;
				return;
			}
			if (toastIdRef.current !== null) {
				toast.success(successLabelRef.current, {
					id: toastIdRef.current,
					description: "Transaction confirmed.",
				});
				toastIdRef.current = null;
			}
			queryClient.invalidateQueries({ queryKey: ["getPositions"] });
		}
	}, [transactionReceipt, queryClient]);

	useEffect(() => {
		if (error || transactionError) {
			const err = error ?? transactionError;
			const shortDesc = err
				? formatContractError(err)
				: "An unexpected error occurred.";
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: shortDesc,
				});
				toastIdRef.current = null;
			}
			if (err) logContractError(err);
		}
	}, [error, transactionError]);

	const runWithErrorHandling = (promise: Promise<unknown>) => {
		return promise.catch((err) => {
			const shortDesc = formatContractError(err);
			logContractError(err);
			if (toastIdRef.current !== null) {
				toast.error("Transaction failed", {
					id: toastIdRef.current,
					description: shortDesc,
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
		const usdcAmountParsed = parseUnits(
			usdcAmount.toString(),
			TOKENS.USDC.decimals,
		);
		const allowance = await getUsdcAllowance(address);
		if (allowance < usdcAmountParsed) {
			const savedSuccessLabel = successLabelRef.current;
			if (toastIdRef.current !== null) {
				toast.dismiss(toastIdRef.current);
				toastIdRef.current = null;
			}
			loadingLabelRef.current = "Approving USDC…";
			toastIdRef.current = toast.loading("Approving USDC…", {
				description: "Waiting for wallet approval.",
			});
			try {
				const approveArgs = {
					address: USDC_ADDRESS,
					abi: USDC_ABI,
					functionName: "approve" as const,
					args: [LEVERAGED_TRADING_ADDRESS, usdcAmountParsed] as const,
				};
				const approveSim = await simulateContract(config, approveArgs);
				console.log("[approve] simulate result:", approveSim);
				const approveHash = await writeContractAsync(approveArgs);
				skipNextReceiptRef.current = true;
				await waitForTransactionReceipt(config, { hash: approveHash });
			} catch (err) {
				if (toastIdRef.current !== null) {
					toast.dismiss(toastIdRef.current);
					toastIdRef.current = null;
				}
				const shortDesc = formatContractError(err);
				logContractError(err);
				toast.error("Approval failed", {
					description: shortDesc,
				});
				reset();
				throw err;
			}
			if (toastIdRef.current !== null) {
				toast.dismiss(toastIdRef.current);
				toastIdRef.current = null;
			}
			toast.success("USDC approved", { description: "Token approval confirmed." });
			successLabelRef.current = savedSuccessLabel;
			loadingLabelRef.current = loadingLabel;
			toastIdRef.current = toast.loading(loadingLabel, {
				description: "Waiting for wallet approval.",
			});
		}
		await openFn();
	};

	const openLongWithUsdc = (
		usdcAmount: number,
		leverageMultiplier: number,
		realizedFeeUsdc: bigint,
	) => {
		const usdcAmountParsed = parseUnits(
			usdcAmount.toString(),
			TOKENS.USDC.decimals,
		);
		const leverageMultiplierParsed = parseUnits(
			leverageMultiplier.toString(),
			4,
		);

		loadingLabelRef.current = "Opening long position…";
		toastIdRef.current = toast.loading("Opening long position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Long position opened";

		const openLong = async () => {
			const args = {
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "openLongWithUsdc" as const,
				args: [
					usdcAmountParsed,
					leverageMultiplierParsed,
					realizedFeeUsdc,
				] as const,
			};
			const sim = await simulateContract(config, args);
			console.log("[openLongWithUsdc] simulate result:", sim);
			return writeContractAsync({ ...args, gas: BigInt(8000000) });
		};

		runWithErrorHandling(
			ensureUsdcAllowanceAndOpen(
				usdcAmount,
				openLong,
				"Opening long position…",
			),
		);
	};

	const openLongWithHbar = (
		marginAmount: number,
		leverageMultiplier: number,
		realizedFeeUsdc: bigint,
	) => {
		const marginAmountParsed = parseUnits(
			marginAmount.toString(),
			TOKENS.HBAR.decimals,
		);
		const leverageMultiplierParsed = parseUnits(
			leverageMultiplier.toString(),
			4,
		);

		loadingLabelRef.current = "Opening long position…";
		toastIdRef.current = toast.loading("Opening long position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Long position opened";

		const openLongHbarArgs = {
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "openLongWithHbar" as const,
			args: [
				marginAmountParsed,
				leverageMultiplierParsed,
				realizedFeeUsdc,
			] as const,
			value: parseUnits(marginAmount.toString(), 18),
		};
		runWithErrorHandling(
			(async () => {
				const sim = await simulateContract(config, openLongHbarArgs);
				console.log("[openLongWithHbar] simulate result:", sim);
				return writeContractAsync({
					...openLongHbarArgs,
					gas: BigInt(8000000),
				});
			})(),
		);
	};

	const openShortWithUsdc = (
		usdcAmount: number,
		leverageMultiplier: number,
		realizedFeeUsdc: bigint,
	) => {
		const usdcAmountParsed = parseUnits(
			usdcAmount.toString(),
			TOKENS.USDC.decimals,
		);
		const leverageMultiplierParsed = parseUnits(
			leverageMultiplier.toString(),
			4,
		);

		loadingLabelRef.current = "Opening short position…";
		toastIdRef.current = toast.loading("Opening short position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Short position opened";

		const openShort = async () => {
			const args = {
				address: LEVERAGED_TRADING_ADDRESS,
				abi: LEVERAGED_TRADING_ABI,
				functionName: "openShortWithUsdc" as const,
				args: [
					usdcAmountParsed,
					leverageMultiplierParsed,
					realizedFeeUsdc,
				] as const,
			};
			const sim = await simulateContract(config, args);
			console.log("[openShortWithUsdc] simulate result:", sim);
			return writeContractAsync({ ...args, gas: BigInt(8000000) });
		};

		runWithErrorHandling(
			ensureUsdcAllowanceAndOpen(
				usdcAmount,
				openShort,
				"Opening short position…",
			),
		);
	};

	const openShortWithHbar = (
		marginAmount: number,
		leverageMultiplier: number,
		realizedFeeUsdc: bigint,
	) => {
		const marginAmountParsed = parseUnits(
			marginAmount.toString(),
			TOKENS.HBAR.decimals,
		);
		const leverageMultiplierParsed = parseUnits(
			leverageMultiplier.toString(),
			4,
		);

		loadingLabelRef.current = "Opening short position…";
		toastIdRef.current = toast.loading("Opening short position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Short position opened";

		const openShortHbarArgs = {
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "openShortWithHbar" as const,
			args: [
				marginAmountParsed,
				leverageMultiplierParsed,
				realizedFeeUsdc,
			] as const,
			value: parseUnits(marginAmount.toString(), 18),
		};
		runWithErrorHandling(
			(async () => {
				const sim = await simulateContract(config, openShortHbarArgs);
				console.log("[openShortWithHbar] simulate result:", sim);
				return writeContractAsync({
					...openShortHbarArgs,
					gas: BigInt(8000000),
				});
			})(),
		);
	};

	const approve = (amount: number) => {
		loadingLabelRef.current = "Approving USDC…";
		toastIdRef.current = toast.loading("Approving USDC…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "USDC approved";

		const approveArgs = {
			address: USDC_ADDRESS,
			abi: USDC_ABI,
			functionName: "approve" as const,
			args: [
				LEVERAGED_TRADING_ADDRESS,
				parseUnits(amount.toString(), TOKENS.USDC.decimals),
			] as const,
		};
		runWithErrorHandling(
			(async () => {
				const sim = await simulateContract(config, approveArgs);
				console.log("[approve] simulate result:", sim);
				return writeContractAsync(approveArgs);
			})(),
		);
	};

	const closePosition = (positionId: number) => {
		loadingLabelRef.current = "Closing position…";
		toastIdRef.current = toast.loading("Closing position…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Position closed";

		const closeArgs = {
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "closePosition" as const,
			args: [BigInt(positionId)] as const,
		};
		return runWithErrorHandling(
			(async () => {
				const sim = await simulateContract(config, closeArgs);
				console.log("[closePosition] simulate result:", sim);
				return writeContractAsync({ ...closeArgs, gas: BigInt(8000000) });
			})(),
		);
	};

	const claim = (positionId: number) => {
		loadingLabelRef.current = "Claiming…";
		toastIdRef.current = toast.loading("Claiming…", {
			description: "Waiting for wallet approval.",
		});
		successLabelRef.current = "Claimed";

		const claimArgs = {
			address: LEVERAGED_TRADING_ADDRESS,
			abi: LEVERAGED_TRADING_ABI,
			functionName: "claim" as const,
			args: [BigInt(positionId)] as const,
		};

		runWithErrorHandling(
			(async () => {
				const sim = await simulateContract(config, claimArgs);
				console.log("[claim] simulate result:", sim);
				return writeContractAsync({
					...claimArgs,
					gas: BigInt(8000000),
				});
			})(),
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
