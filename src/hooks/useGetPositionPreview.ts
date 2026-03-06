import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";
import { FEES } from "@/constants/trading";
import { TOKENS } from "@/constants/tokens";
import type { PositionSummaryData, Token, TradeDirection } from "@/types";
import { calculateFees } from "@/utils/math";
import { formatUnits, parseUnits } from "viem";
import { useMemo } from "react";
import { useReadContract } from "wagmi";

interface PositionPreviewRaw {
	collateralAmount: bigint;
	debtAmount: bigint;
	entryPrice: bigint;
	liquidationPrice: bigint;
	positionSizeUsd: bigint;
	collateralAsset: `0x${string}`;
	debtAsset: `0x${string}`;
}

const PRICE_DECIMALS = 18;
const USDC_ADDRESS = TOKENS.USDC.address.toLowerCase();

function transformPreviewToSummary(
	preview: PositionPreviewRaw,
	amount: number,
	depositTokenSymbol: string,
): PositionSummaryData {
	const entryPriceNum = Number(formatUnits(preview.entryPrice, PRICE_DECIMALS));
	const liquidationPriceNum = Number(
		formatUnits(preview.liquidationPrice, PRICE_DECIMALS),
	);
	const positionSizeUsdNum = Number(
		formatUnits(preview.positionSizeUsd, 8),
	);

	const isUsdcCollateral =
		preview.collateralAsset.toLowerCase() === USDC_ADDRESS;
	const collateralDecimals = isUsdcCollateral ? 6 : 8;
	const positionSize = Number(
		formatUnits(preview.collateralAmount, collateralDecimals),
	);
	const positionSizeUnit = isUsdcCollateral ? "USDC" : "HBAR";

	const depositUsd =
		depositTokenSymbol === "USDC" ? amount : amount * entryPriceNum;
	const fees = calculateFees(depositUsd, positionSizeUsdNum, FEES);
	return {
		positionSize,
		positionSizeUnit,
		positionValue: positionSizeUsdNum,
		entryPrice: entryPriceNum,
		estLiquidationPrice: liquidationPriceNum,
		platformFee: fees.platform,
		tradingFee: fees.trading,
		hourlyBorrowFee: fees.hourlyBorrow,
	};
}

export function useGetPositionPreview(
	depositAmount: string,
	depositToken: Token,
	leverage: number,
	direction: TradeDirection,
) {
	const amount = Number.parseFloat(depositAmount) || 0;
	const shouldFetchPreview = amount > 0 && leverage > 0;

	const { data: positionPreview, ...rest } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getPositionPreview",
		args: shouldFetchPreview
			? [
					parseUnits(depositAmount, depositToken.decimals),
					BigInt(Math.round(leverage * 10000)),
					direction === "long",
					depositToken.symbol === "USDC",
				]
			: undefined,
	});

	console.log('positionPreview', positionPreview);

	const positionSummaryData = useMemo((): PositionSummaryData | undefined => {
		if (!positionPreview) return undefined;
		return transformPreviewToSummary(
			positionPreview as PositionPreviewRaw,
			amount,
			depositToken.symbol,
		);
	}, [positionPreview, amount, depositToken.symbol]);

	return { positionPreview, positionSummaryData, ...rest };
}
