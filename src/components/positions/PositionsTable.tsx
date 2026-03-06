import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";
import type { Position } from "@/types";
import { formatUnits } from "viem";
import { useState } from "react";
import { useAccount, useReadContract } from "wagmi";
import { ArrowLeftRight } from "lucide-react";
import { motion } from "framer-motion";
import ClosePositionModal from "./ClosePositionModal";
import PositionRow from "./PositionRow";

interface PositionsTableProps {
	positions: Position[];
	showClose?: boolean;
	showLiquidationPrice?: boolean;
}

const COLUMN_HEADERS = [
	"Pair",
	"Deposit",
	"Entry Price",
	"Est Liq. Price",
	"PnL (Net/Gross)",
	"Action",
];

export default function PositionsTable({
	positions,
	showClose = true,
	showLiquidationPrice = true,
}: PositionsTableProps) {
	const { address: userAddress } = useAccount();
	const [modalOpen, setModalOpen] = useState(false);
	const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
	const [positionSizeDisplayToken, setPositionSizeDisplayToken] =
		useState<"HBAR" | "USDC">("HBAR");

	const handleCloseClick = (position: Position) => {
		setSelectedPosition(position);
		setModalOpen(true);
	};

	const handleModalOpenChange = (open: boolean) => {
		setModalOpen(open);
		if (!open) setSelectedPosition(null);
	};

	const { data: liquidationPrice } = useReadContract({
		address: LEVERAGED_TRADING_ADDRESS,
		abi: LEVERAGED_TRADING_ABI,
		functionName: "getEstimatedLiquidationPrice",
		args: [userAddress],
	});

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
						{COLUMN_HEADERS.slice(1)
							.filter((h) => h !== "Est Liq. Price" || showLiquidationPrice)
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
							showClose={showClose}
							showLiquidationPrice={showLiquidationPrice}
							positionSizeDisplayToken={positionSizeDisplayToken}
							liquidationPrice={
								liquidationPrice
									? Number(formatUnits(liquidationPrice as bigint, 18))
									: 0
							}
							onCloseClick={showClose ? handleCloseClick : undefined}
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
