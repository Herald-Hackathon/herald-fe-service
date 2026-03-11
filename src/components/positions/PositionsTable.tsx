import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";
import type { Position } from "@/types";
import { formatUnits } from "viem";
import { useMemo, useState } from "react";
import type { Abi } from "viem";
import { useAccount, useReadContracts } from "wagmi";
import { ArrowLeftRight } from "lucide-react";
import { motion } from "framer-motion";
import ClosePositionModal from "./ClosePositionModal";
import PositionRow from "./PositionRow";
import { useLeveragedTrading } from "@/hooks/useLeveragedTrading";

interface PositionsTableProps {
	positions: Position[];
	showClose?: boolean;
	showLiquidationPrice?: boolean;
	isHistoryTab?: boolean;
}

const COLUMN_HEADERS = [
	"Pair",
	"Deposit",
	"Entry Price",
	"Est Liq. Price",
	"PnL(ROI %)",
	"Action",
];

const HISTORY_COLUMN_HEADERS = [
	"Pair",
	"Deposit",
	"Entry Price",
	"Exit Price",
	"Est Liq. Price",
	"PnL(ROI %)",
	"Open / Close",
];

export default function PositionsTable({
	positions,
	showClose = true,
	showLiquidationPrice = true,
	isHistoryTab = false,
}: PositionsTableProps) {
	const { address: userAddress } = useAccount();
	const [modalOpen, setModalOpen] = useState(false);
	const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
	const [positionSizeDisplayToken, setPositionSizeDisplayToken] =
		useState<"HBAR" | "USDC">("HBAR");
	const { claim, isPending: isClaimPending, isConfirming: isClaimConfirming } =
		useLeveragedTrading();
	const isClaiming = isClaimPending || isClaimConfirming;

	const handleCloseClick = (position: Position) => {
		setSelectedPosition(position);
		setModalOpen(true);
	};

	const handleModalOpenChange = (open: boolean) => {
		setModalOpen(open);
		if (!open) setSelectedPosition(null);
	};

	const handleClaimClick = (position: Position) => {
		claim(Number(position.id));
	};

	const contracts = useMemo(
		() =>
			userAddress && showLiquidationPrice
				? positions.map((position) => ({
						address: LEVERAGED_TRADING_ADDRESS,
						abi: LEVERAGED_TRADING_ABI,
						functionName: "getEstimatedLiquidationPrice" as const,
						args: [userAddress, BigInt(position.id)] as const,
					}))
				: [],
		[positions, userAddress, showLiquidationPrice],
	);

	const { data: liquidationResults } = useReadContracts({
		contracts: contracts as readonly {
			address: `0x${string}`;
			abi: Abi;
			functionName: string;
			args: readonly unknown[];
		}[],
		query: {
			enabled:
				!!userAddress &&
				positions.length > 0 &&
				showLiquidationPrice,
		},
	});

	const liquidationPriceByPositionId = useMemo(() => {
		const map = new Map<string, number>();
		liquidationResults?.forEach((item, i) => {
			const position = positions[i];
			if (position && item?.status === "success" && item.result != null) {
				map.set(
					position.id,
					Number(formatUnits(item.result as bigint, 18)),
				);
			}
		});
		return map;
	}, [liquidationResults, positions]);

	if (positions.length === 0) {
		return (
			<div className="flex items-center justify-center py-12 text-sm text-(--text-secondary)">
				No positions found
			</div>
		);
	}

	return (
		<div className="overflow-x-auto">
			<table className="w-full">
				<thead>
					<tr className="border-b border-(--border)">
						{isHistoryTab && (
							<th className="px-3 py-2.5 text-left text-xs font-medium text-(--text-secondary) uppercase tracking-wider">
								Type
							</th>
						)}
						<th className="px-3 py-2.5 text-left text-xs font-medium text-(--text-secondary) uppercase tracking-wider">
							{COLUMN_HEADERS[0]}
						</th>
						<th className="px-3 py-2.5 text-left text-xs font-medium text-(--text-secondary) uppercase tracking-wider">
							<div className="flex items-center gap-1.5">
								<span>Size ({positionSizeDisplayToken})</span>
								<motion.button
									type="button"
									onClick={() =>
										setPositionSizeDisplayToken((t) => (t === "HBAR" ? "USDC" : "HBAR"))
									}
									whileHover={{ scale: 1.2 }}
									whileTap={{ scale: 0.9, rotate: 180 }}
									className="p-0.5 rounded-md hover:bg-(--bg-tertiary) text-(--text-secondary) hover:text-(--text-primary) transition-colors"
									title={`Show in ${positionSizeDisplayToken === "HBAR" ? "USDC" : "HBAR"}`}
								>
									<ArrowLeftRight size={14} />
								</motion.button>
							</div>
						</th>
						{(isHistoryTab ? HISTORY_COLUMN_HEADERS : COLUMN_HEADERS)
							.slice(1)
							.filter((h) => h !== "Est Liq. Price" || showLiquidationPrice)
							.filter((h) => h !== "Action" || (showClose && !isHistoryTab))
							.map((header) => (
								<th
									key={header}
									className="px-3 py-2.5 text-left text-xs font-medium text-(--text-secondary) uppercase tracking-wider"
								>
									{header}
								</th>
							))}
					</tr>
				</thead>
				<tbody>
					{positions.map((position, i) => (
						<PositionRow
							key={position.id}
							position={position}
							index={i}
							showClose={showClose && !isHistoryTab}
							showLiquidationPrice={showLiquidationPrice}
							isHistoryTab={isHistoryTab}
							positionSizeDisplayToken={positionSizeDisplayToken}
							liquidationPrice={
								liquidationPriceByPositionId.get(position.id) ?? 0
							}
							onCloseClick={showClose && !isHistoryTab ? handleCloseClick : undefined}
							onClaimClick={isHistoryTab ? handleClaimClick : undefined}
							isClaiming={isHistoryTab && isClaiming}
						/>
					))}
				</tbody>
			</table>
			<ClosePositionModal
				position={selectedPosition}
				open={modalOpen}
				onOpenChange={handleModalOpenChange}
			/>
		</div>
	);
}
