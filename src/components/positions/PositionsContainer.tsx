import Tabs from "@/components/ui/Tabs";
import {
	TOKENS
} from "@/constants";
import { useWallet } from "@/hooks/useWallet";
import {
	useGetPositions,
	type Position as ApiPosition,
} from "@/services/api/endpoints/position";
import { usePriceStore } from "@/stores/priceStore";
import type { Position, PositionStatus } from "@/types";
import { useMemo, useState } from "react";
import { formatUnits } from "viem";
import Button from "../ui/Button";
import PositionsTable from "./PositionsTable";

// --- SMC (on-chain) approach — kept for reference ---
// import { useAccount, useReadContracts } from "wagmi";
// import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";
//
// interface PositionInfo {
// 	active: boolean;
// 	collateralAmount: bigint;
// 	collateralAsset: string;
// 	debtAmount: bigint;
// 	debtAsset: string;
// 	entryPrice: bigint;
// 	isLong: boolean;
// 	marginAmount: bigint;
// 	openTimestamp: bigint;
// }
//
// interface PositionsDataFromContract {
// 	[positionId: number]: PositionInfo;
// }
//
// function mapContractPositions(
// 	contractPositions: PositionInfo[],
// 	currentPrice: number,
// ): Position[] {
// 	return contractPositions.map((pos, index) => {
// 		const entryPrice = Number(pos.entryPrice) / 1e18;
// 		const collateralAmount = Number(pos.collateralAmount) / 1e8;
// 		const marginAmount = Number(pos.marginAmount) / 1e8;
// 		const debtAmount = Number(pos.debtAmount) / 1e8;
// 		const leverage = marginAmount > 0 ? collateralAmount / marginAmount : 1;
// 		const positionSize = debtAmount;
// 		const positionValue = positionSize * entryPrice;
// 		const pnlGross = pos.isLong
// 			? (currentPrice - entryPrice) * positionSize
// 			: (entryPrice - currentPrice) * positionSize;
// 		return {
// 			id: index.toString(),
// 			pair: "HBAR-USDC",
// 			direction: pos.isLong ? "long" : "short",
// 			depositToken: "USDC",
// 			depositAmount: marginAmount,
// 			leverage,
// 			positionSize,
// 			positionValue,
// 			entryPrice,
// 			currentPrice,
// 			estLiquidationPrice: 0,
// 			pnlNet: pnlGross,
// 			pnlGross,
// 			pnlPercent: marginAmount > 0 ? (pnlGross / marginAmount) * 100 : 0,
// 			status: pos.active ? "open" : "closed",
// 			openedAt: Number(pos.openTimestamp) * 1000,
// 		} satisfies Position;
// 	});
// }
//
// const { address } = useAccount();
// const { data: contractResults } = useReadContracts({
// 	contracts: [
// 		{
// 			address: LEVERAGED_TRADING_ADDRESS,
// 			abi: LEVERAGED_TRADING_ABI,
// 			functionName: "getPositions",
// 			args: address ? [address] : undefined,
// 		},
// 	],
// 	query: { enabled: !!address },
// });
// const raw = contractResults?.[0]?.result as PositionsDataFromContract | undefined;
// const positionArray = Object.values(raw ?? {}) as PositionInfo[];
// const positions = mapContractPositions(positionArray, currentPrice);
// --- end SMC approach ---

const TABS = [
	{ label: "Position", value: "position" },
	{ label: "History", value: "history" },
];

function mapApiPositions(
	apiPositions: ApiPosition[],
	currentPrice: number,
): Position[] {
	const price = Number(currentPrice) || 0;
	return apiPositions.map((pos) => {
		const isUsdcPosition =
			pos.deposit_token === TOKENS.USDC.address.toLowerCase();
		const entryPrice = Number(formatUnits(BigInt(pos.entry_price), 18)) || 0;
		const marginAmount =
			formatUnits(
				BigInt(pos.margin_amount),
				isUsdcPosition ? TOKENS.USDC.decimals : TOKENS.HBAR.decimals,
			) || 0;
		// Long: total_collateral in HBAR; short: total_collateral in USDC
		const positionSizeHbar =
			pos.is_long
				? Number(formatUnits(BigInt(pos.total_collateral), TOKENS.HBAR.decimals)) || 0
				: entryPrice > 0
					? Number(formatUnits(BigInt(pos.total_collateral), TOKENS.USDC.decimals)) / entryPrice || 0
					: 0;
		const positionSizeUsdc =
			pos.is_long
				? positionSizeHbar * entryPrice
				: Number(formatUnits(BigInt(pos.total_collateral), TOKENS.USDC.decimals)) || 0;
		const pnlGross = pos.is_long
			? (price - entryPrice) * positionSizeHbar
			: (entryPrice - price) * positionSizeHbar;

		return {
			id: pos.position_id.toString(),
			pair: "HBAR-USDC",
			direction: pos.is_long ? "long" : "short",
			depositToken: isUsdcPosition ? "USDC" : "HBAR",
			depositAmount: Number(marginAmount),
			leverage: Number(pos.leverage_level.toFixed(2)) || 1,
			positionSizeHbar,
			positionSizeUsdc,
			entryPrice,
			currentPrice: price,
			estLiquidationPrice: 0,
			pnlNet: pnlGross,
			pnlGross,
			pnlPercent:
				Number(marginAmount) > 0 ? (pnlGross / Number(marginAmount)) * 100 : 0,
			status: pos.status as PositionStatus,
			openedAt: new Date(pos.created_at).getTime(),
			closedAt: pos.closed_at ? new Date(pos.closed_at).getTime() : undefined,
		} satisfies Position;
	});
}

export default function PositionsContainer() {
	const [activeTab, setActiveTab] = useState("position");
	const { address } = useWallet();
	const currentPrice = usePriceStore((s) => s.prices["HBAR-USDC"]?.price ?? 0);

	const {
		data: positionsData,
		refetch: refetchPositions,
		isFetching: isLoadingPositions,
	} = useGetPositions(address ?? "");

	const positions = useMemo<Position[]>(() => {
		const items = positionsData?.data?.items;
		if (!items) return [];
		return mapApiPositions(items, currentPrice);
	}, [positionsData, currentPrice]);

	const openPositions = positions.filter((p) => p.status === "open");
	const closedPositions = positions.filter((p) => p.status !== "open");
	
	return (
		<div className="flex flex-col h-full bg-(--bg-secondary) rounded-lg overflow-hidden">
			<div className="px-3 py-2 border-b border-(--border) flex justify-between items-center gap-3">
				<Tabs
					tabs={TABS}
					value={activeTab}
					onChange={setActiveTab}
					className="w-full "
				/>
				<Button
					size="sm"
					onClick={() => refetchPositions()}
					// disabled={isLoadingPositions}
					loading={isLoadingPositions}
				>
					Refetch
				</Button>
			</div>

			<div className="flex-1 overflow-auto">
				{activeTab === "position" ? (
					<PositionsTable positions={openPositions} showClose />
				) : (
					<PositionsTable positions={closedPositions} showClose={false} />
				)}
			</div>
		</div>
	);
}
