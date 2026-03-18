import Button from "@/components/ui/Button";
import { useGetMaxDeposit } from "@/hooks/useGetMaxDeposit";
import { useGetPositionPreview } from "@/hooks/useGetPositionPreview";
import { useLeveragedTrading } from "@/hooks/useLeveragedTrading";
import { useTradeForm } from "@/hooks/useTradeForm";
import { useWallet } from "@/hooks/useWallet";
import { useBalance } from "wagmi";
import { formatUnits } from "viem";
import { useEffect, useMemo } from "react";
import DepositAmountInput from "./DepositAmountInput";
import DepositTokenSelect from "./DepositTokenSelect";
import DirectionTabs from "./DirectionTabs";
import LeverageSlider from "./LeverageSlider";
import PositionSummary from "./PositionSummary";
import SubmitButton from "./SubmitButton";

const EMPTY_SUMMARY = {
	positionSize: 0,
	positionSizeUnit: "HBAR" as const,
	positionValue: 0,
	entryPrice: 0,
	estLiquidationPrice: 0,
	platformFee: 0,
	tradingFee: 0,
	hourlyBorrowFee: 0,
};

export default function TradePanel() {
	const { isConnected, address, connect } = useWallet();
	const {
		openLongWithUsdc,
		openLongWithHbar,
		openShortWithUsdc,
		openShortWithHbar,
		isPending,
		isConfirming,
	} = useLeveragedTrading();
	const {
		depositToken,
		setDepositToken,
		depositAmount,
		setDepositAmount,
		leverage,
		setLeverage,
		direction,
		setDirection,
		isValid,
	} = useTradeForm();

	const { data: balance } = useBalance({
		address: address as `0x${string}`,
		token:
			depositToken.symbol === "HBAR"
				? undefined
				: (depositToken.address as `0x${string}`),
	});

	const isUSDCMargin = depositToken.symbol === "USDC";
	const { maxDeposit } = useGetMaxDeposit(leverage, direction, isUSDCMargin);

	const depositNum = Number.parseFloat(depositAmount) || 0;
	const exceedsMax = useMemo(
		() => maxDeposit !== undefined && depositNum > 0 && depositNum > maxDeposit,
		[maxDeposit, depositNum],
	);

	const { positionPreview, positionSummaryData, isFetching: isPreviewLoading, isPreviewStale } = useGetPositionPreview(
		depositAmount,
		depositToken,
		leverage,
		direction,
	);

	const displaySummary = positionSummaryData ?? EMPTY_SUMMARY;

	const handleMax = () => {
		if (balance) {
			const maxAmount = formatUnits(balance.value, balance.decimals);
			setDepositAmount(maxAmount);
		}
	};

	useEffect(() => {
		setDepositAmount("");
	}, [depositToken.symbol, setDepositAmount]);

	return (
		<div className="flex flex-col h-full bg-(--bg-secondary) rounded-lg overflow-hidden border border-(--border) shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
			<div className="px-4 py-3 border-b border-(--border)">
				<h2 className="text-base font-semibold text-(--text-primary)">
					Open Position
				</h2>
			</div>

			<div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
				<DirectionTabs value={direction} onChange={setDirection} />

				<DepositTokenSelect value={depositToken} onChange={setDepositToken} />

				<DepositAmountInput
					value={depositAmount}
					onChange={setDepositAmount}
					onMax={handleMax}
					maxDeposit={maxDeposit}
					tokenSymbol={depositToken.symbol}
					exceedsMax={exceedsMax}
				/>

				<LeverageSlider
					value={leverage}
					onChange={setLeverage}
					depositAmount={depositAmount}
					direction={direction}
					isUSDCMargin={isUSDCMargin}
				/>

				{isConnected ? (
					<SubmitButton
						direction={direction}
						loading={isPreviewLoading || isPreviewStale}
						disabled={!isValid || exceedsMax || isPending || isConfirming || !positionPreview || isPreviewStale}
						onClick={() => {
							const preview = positionPreview as { platformFeeEstimateUsdc: bigint; swapFeeEstimateUsdc: bigint; flashLoanFeeUsdc: bigint } | undefined;
							if (!preview) return;
							const amount = Number.parseFloat(depositAmount);
							const isUsdc = depositToken.symbol === "USDC";
							const realizedFeeUsdc = preview.platformFeeEstimateUsdc + preview.swapFeeEstimateUsdc + preview.flashLoanFeeUsdc;
							if (direction === "long") {
								if (isUsdc) openLongWithUsdc(amount, leverage, realizedFeeUsdc);
								else openLongWithHbar(amount, leverage, realizedFeeUsdc);
							} else {
								if (isUsdc) openShortWithUsdc(amount, leverage, realizedFeeUsdc);
								else openShortWithHbar(amount, leverage, realizedFeeUsdc);
							}
						}}
					/>
				) : (
					<Button
						variant="primary"
						size="lg"
						className="w-full"
						onClick={connect}
					>
						Connect Wallet
					</Button>
				)}

				<div className="border-t border-(--border) pt-3">
					<PositionSummary data={displaySummary} />
				</div>
			</div>
		</div>
	);
}
