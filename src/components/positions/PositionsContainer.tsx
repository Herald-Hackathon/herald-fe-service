import Tabs from "@/components/ui/Tabs";
import { TOKENS } from "@/constants";
import { useWallet } from "@/hooks/useWallet";
import {
	useGetPositions,
	type Position as ApiPosition,
} from "@/services/api/endpoints/position";
import { useEstimatedProfitStore } from "@/stores/estimatedProfitStore";
import { usePriceStore } from "@/stores/priceStore";
import type { Position, PositionStatus } from "@/types";
import { useMemo, useState } from "react";
import { formatUnits } from "viem";
import PositionsTable from "./PositionsTable";
import { useGetTokenPrice } from "@/services/api/endpoints";

const TABS = [
	{ label: "Position", value: "position" },
	{ label: "History", value: "history" },
];

function mapApiPositions(
	apiPositions: ApiPosition[],
	currentPrice: number,
	estimatedProfitByPositionId: Record<
		string,
		{ realizedProfitUsdc: number; currentPrice: number }
	>,
): Position[] {
	const price = Number(currentPrice) || 0;
	return apiPositions.map((pos) => {
		const isUsdcPosition = pos.deposit_token
			? pos.deposit_token === TOKENS.USDC.address.toLowerCase()
			: pos.collateral_asset === TOKENS.USDC.address.toLowerCase();
		const entryPrice = Number(formatUnits(BigInt(pos.entry_price), 18)) || 0;
		const marginAmount =
			formatUnits(
				BigInt(pos.margin_amount),
				isUsdcPosition ? TOKENS.USDC.decimals : TOKENS.HBAR.decimals,
			) || 0;
		const marginAmountNum = Number(marginAmount);
		const positionSizeHbar = pos.is_long
			? Number(
					formatUnits(BigInt(pos.total_collateral), TOKENS.HBAR.decimals),
				) || 0
			: entryPrice > 0
				? Number(
						formatUnits(BigInt(pos.total_collateral), TOKENS.USDC.decimals),
					) / entryPrice || 0
				: 0;
		const positionSizeUsdc = pos.is_long
			? positionSizeHbar * entryPrice
			: Number(
					formatUnits(BigInt(pos.total_collateral), TOKENS.USDC.decimals),
				) || 0;

		const isClosed =
			pos.status === "closed" ||
			pos.status === "liquidated" ||
			pos.status === "claimed";
		const wsEstimated = estimatedProfitByPositionId[pos.position_id.toString()];
		const apiRealizedPnlUsdc = Number(
			formatUnits(
				BigInt(pos.realized_profit_usdc ?? "0"),
				TOKENS.USDC.decimals,
			),
		);
		const realizedProfitUsdc = wsEstimated
			? wsEstimated.realizedProfitUsdc
			: apiRealizedPnlUsdc;
		const effectivePrice = wsEstimated?.currentPrice ?? price;
		const pnlGross =
			wsEstimated || isClosed
				? realizedProfitUsdc
				: pos.is_long
					? (effectivePrice - entryPrice) * positionSizeHbar
					: (entryPrice - effectivePrice) * positionSizeHbar;

		const exitPrice =
			pos.exit_price && pos.exit_price !== "0"
				? Number(formatUnits(BigInt(pos.exit_price), 18))
				: undefined;

		return {
			id: pos.position_id.toString(),
			pair: "HBAR-USDC",
			direction: pos.is_long ? "long" : "short",
			depositToken: isUsdcPosition ? "USDC" : "HBAR",
			depositAmount: marginAmountNum,
			leverage: Number(pos.leverage_level.toFixed(2)) || 1,
			positionSizeHbar,
			positionSizeUsdc,
			entryPrice,
			currentPrice: price,
			estLiquidationPrice: 0,
			pnlNet: pnlGross,
			pnlGross,
			pnlPercent: isUsdcPosition
				? marginAmountNum > 0
					? (pnlGross / marginAmountNum) * 100
					: 0
				: marginAmountNum > 0 && entryPrice > 0
					? (pnlGross / (marginAmountNum * entryPrice)) * 100
					: 0,
			realizedPnlUsdc: apiRealizedPnlUsdc,
			realizedFeeUsdc: Number(
				formatUnits(BigInt(pos.realized_fee_usdc ?? "0"), TOKENS.USDC.decimals),
			),
			status: pos.status as PositionStatus,
			openedAt: new Date(pos.created_at).getTime(),
			closedAt: pos.closed_at ? new Date(pos.closed_at).getTime() : undefined,
			exitPrice,
			openTxHash: pos.open_tx_hash || undefined,
			closeTxHash: pos.close_tx_hash || undefined,
		} satisfies Position;
	});
}

export default function PositionsContainer() {
	const [activeTab, setActiveTab] = useState("position");
	const { address } = useWallet();
	const wsPrice = usePriceStore((s) => s.wsPrice["HBAR"] ?? 0);
	const { data: priceData } = useGetTokenPrice("hbar");
	const estimatedProfitByPositionId = useEstimatedProfitStore(
		(s) => s.byPositionId,
	);

	const currentPrice =
		priceData?.price != null ? Number(priceData.price) : wsPrice;

	const status =
		activeTab === "position" ? ["open"] : ["closed", "liquidated", "claimed"];
	const { data: positionsData } = useGetPositions(address ?? "", status);

	const positions = useMemo<Position[]>(() => {
		const items = positionsData?.data?.items;
		if (!items) return [];
		return mapApiPositions(items, currentPrice, estimatedProfitByPositionId);
	}, [positionsData, currentPrice, estimatedProfitByPositionId]);

	return (
		<div className="flex flex-col h-full bg-(--bg-secondary) rounded-lg overflow-hidden border border-(--border) shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
			<div className="py-2 flex justify-between items-center">
				<Tabs
					tabs={TABS}
					value={activeTab}
					onChange={setActiveTab}
					className="w-full pl-3"
				/>
			</div>

			<div className="flex-1 min-h-0 overflow-auto">
				<PositionsTable
					positions={positions}
					showClose={activeTab === "position"}
					showLiquidationPrice={activeTab === "position"}
					isHistoryTab={activeTab === "history"}
				/>
			</div>
		</div>
	);
}
