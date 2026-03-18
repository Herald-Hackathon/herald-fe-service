import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";
import { TOKENS } from "@/constants/tokens";
import type { PositionSummaryData, Token, TradeDirection } from "@/types";
import { formatUnits, parseUnits } from "viem";
import { useMemo } from "react";
import { useReadContract } from "wagmi";
import { useDebouncedValue } from "./useDebouncedValue";

interface PositionPreviewRaw {
	collateralAmount: bigint;
	debtAmount: bigint;
	entryPrice: bigint;
	liquidationPrice: bigint;
	positionSizeUsdc: bigint;
	collateralAsset: `0x${string}`;
	debtAsset: `0x${string}`;
	flashLoanFeeUsdc: bigint;
	swapFeeEstimateUsdc: bigint;
	platformFeeBps: bigint;
	platformFeeEstimateUsdc: bigint;
	borrowCostPerHourUsdc: bigint;
}

const PRICE_DECIMALS = 18;
const USDC_ADDRESS = TOKENS.USDC.address.toLowerCase();

const USDC_DECIMALS = 6;

function transformPreviewToSummary(preview: PositionPreviewRaw): PositionSummaryData {
	const entryPriceNum = Number(formatUnits(preview.entryPrice, PRICE_DECIMALS));
	const liquidationPriceNum = Number(
		formatUnits(preview.liquidationPrice, PRICE_DECIMALS),
	);
	const positionSizeUsdcNum = Number(
		formatUnits(preview.positionSizeUsdc, USDC_DECIMALS),
	);

	const isUsdcCollateral =
		preview.collateralAsset.toLowerCase() === USDC_ADDRESS;
	const collateralDecimals = isUsdcCollateral ? 6 : 8;
	const positionSize = Number(
		formatUnits(preview.collateralAmount, collateralDecimals),
	);
	const positionSizeUnit = isUsdcCollateral ? "USDC" : "HBAR";

	const platformFee = Number(
		formatUnits(preview.platformFeeEstimateUsdc, USDC_DECIMALS),
	);
	const swapFee = Number(
		formatUnits(preview.swapFeeEstimateUsdc, USDC_DECIMALS),
	);
	const flashLoanFee = Number(
		formatUnits(preview.flashLoanFeeUsdc, USDC_DECIMALS),
	);
	const hourlyBorrowFee = Number(
		formatUnits(preview.borrowCostPerHourUsdc, USDC_DECIMALS),
	);

	return {
		positionSize,
		positionSizeUnit,
		positionValue: positionSizeUsdcNum,
		entryPrice: entryPriceNum,
		estLiquidationPrice: liquidationPriceNum,
		platformFee,
		tradingFee: swapFee + flashLoanFee,
		hourlyBorrowFee,
	};
}

export function useGetPositionPreview(
	depositAmount: string,
	depositToken: Token,
	leverage: number,
	direction: TradeDirection,
) {
	const debouncedAmount = useDebouncedValue(depositAmount, 500);
	const debouncedLeverage = useDebouncedValue(leverage, 500);
	const amount = Number.parseFloat(debouncedAmount) || 0;
	const shouldFetchPreview = amount > 0 && debouncedLeverage > 0;

	const { data: positionPreview, isFetching } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getPositionPreview",
		args: shouldFetchPreview
			? [
					parseUnits(debouncedAmount, depositToken.decimals),
					BigInt(Math.round(debouncedLeverage * 10000)),
					direction === "long",
					depositToken.symbol === "USDC",
				]
			: undefined,
		query: {
			enabled: shouldFetchPreview,
			staleTime: 30_000,
			gcTime: 60_000,
			refetchOnWindowFocus: false,
			refetchOnMount: false,
		},
	});

	const positionSummaryData = useMemo((): PositionSummaryData | undefined => {
		if (!positionPreview) return undefined;
		return transformPreviewToSummary(positionPreview as PositionPreviewRaw);
	}, [positionPreview]);
	const isPreviewStale = depositAmount !== debouncedAmount || leverage !== debouncedLeverage;

	return { positionPreview, positionSummaryData, isPreviewStale, isFetching };
}
