import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";
import type { Position } from "@/types";
import { formatUnits } from "viem";
import { useMemo, useState, useRef, useCallback } from "react";
import type { Abi } from "viem";
import { useAccount, useReadContracts } from "wagmi";
import { ArrowLeftRight, GripVertical, Info } from "lucide-react";
import { motion } from "framer-motion";
import ClosePositionModal from "./ClosePositionModal";
import ClaimPositionModal from "./ClaimPositionModal";
import PositionRow from "./PositionRow";
import ColumnSettingsPopover from "./ColumnSettingsPopover";
import { useColumnSettings, type ColumnDef } from "@/hooks/useColumnSettings";

interface PositionsTableProps {
	positions: Position[];
	showClose?: boolean;
	showLiquidationPrice?: boolean;
	isHistoryTab?: boolean;
}

const OPEN_COLUMNS: ColumnDef[] = [
	{ id: "pair", label: "Pair", alwaysVisible: true },
	{ id: "size", label: "Size", defaultVisible: true },
	{ id: "deposit", label: "Deposit", defaultVisible: true },
	{ id: "entryPrice", label: "Entry Price", defaultVisible: true },
	{ id: "estLiqPrice", label: "Est Liq. Price", defaultVisible: true },
	{ id: "pnl", label: "PnL(ROI %)", defaultVisible: true },
	{ id: "action", label: "Action", alwaysVisible: true },
];

const HISTORY_COLUMNS: ColumnDef[] = [
	{ id: "type", label: "Type", alwaysVisible: true },
	{ id: "pair", label: "Pair", alwaysVisible: true },
	{ id: "size", label: "Size", defaultVisible: true },
	{ id: "deposit", label: "Deposit", defaultVisible: true },
	{ id: "entryPrice", label: "Entry Price", defaultVisible: true },
	{ id: "exitPrice", label: "Exit Price", defaultVisible: true },
	{ id: "pnl", label: "Realized PnL", defaultVisible: true },
	{ id: "openClose", label: "Open / Close", defaultVisible: true },
];

export default function PositionsTable({
	positions,
	showClose = true,
	showLiquidationPrice = true,
	isHistoryTab = false,
}: PositionsTableProps) {
	const { address: userAddress } = useAccount();
	const [modalOpen, setModalOpen] = useState(false);
	const [selectedPosition, setSelectedPosition] = useState<Position | null>(
		null,
	);
	const [claimModalOpen, setClaimModalOpen] = useState(false);
	const [selectedPositionForClaim, setSelectedPositionForClaim] =
		useState<Position | null>(null);
	const [positionSizeDisplayToken, setPositionSizeDisplayToken] = useState<
		"HBAR" | "USDC"
	>("HBAR");

	const columnDefs = isHistoryTab ? HISTORY_COLUMNS : OPEN_COLUMNS;
	const storageKey = isHistoryTab
		? "herald-columns-history"
		: "herald-columns-open";
	const {
		visibleColumns,
		allColumns,
		toggleColumn,
		reorderColumns,
		setColumnOrder,
		isHidden,
	} = useColumnSettings(storageKey, columnDefs);

	// Filter out columns based on props
	const filteredColumns = visibleColumns.filter((id) => {
		if (id === "estLiqPrice" && !showLiquidationPrice) return false;
		if (id === "action" && (!showClose || isHistoryTab)) return false;
		return true;
	});

	// Drag state for header reordering
	const [dragColId, setDragColId] = useState<string | null>(null);
	const [dragOverColId, setDragOverColId] = useState<string | null>(null);
	const dragRef = useRef<string | null>(null);

	const handleCloseClick = useCallback((position: Position) => {
		setSelectedPosition(position);
		setModalOpen(true);
	}, []);

	const handleModalOpenChange = useCallback((open: boolean) => {
		setModalOpen(open);
		if (!open) setSelectedPosition(null);
	}, []);

	const handleClaimModalOpenChange = useCallback((open: boolean) => {
		setClaimModalOpen(open);
		if (!open) setSelectedPositionForClaim(null);
	}, []);

	const handleClaimClick = useCallback((position: Position) => {
		setSelectedPositionForClaim(position);
		setClaimModalOpen(true);
	}, []);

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
			enabled: !!userAddress && positions.length > 0 && showLiquidationPrice,
		},
	});

	const liquidationPriceByPositionId = useMemo(() => {
		const map = new Map<string, number>();
		liquidationResults?.forEach((item, i) => {
			const position = positions[i];
			if (position && item?.status === "success" && item.result != null) {
				map.set(position.id, Number(formatUnits(item.result as bigint, 18)));
			}
		});
		return map;
	}, [liquidationResults, positions]);

	const renderHeaderContent = (colId: string) => {
		if (colId === "pnl" && isHistoryTab) {
			return (
				<div className="flex items-center gap-1">
					<span>Realized PnL</span>
					<span className="relative group/tip">
						<Info size={12} className="opacity-50 cursor-help" />
						<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-[10px] rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50 font-normal normal-case">
							Net profit or loss after all fees for closed positions
						</span>
					</span>
				</div>
			);
		}
		if (colId === "size") {
			return (
				<div className="flex items-center gap-1.5">
					<span>Size ({positionSizeDisplayToken})</span>
					<motion.button
						type="button"
						onClick={(e) => {
							e.stopPropagation();
							setPositionSizeDisplayToken((t) =>
								t === "HBAR" ? "USDC" : "HBAR",
							);
						}}
						whileHover={{ scale: 1.2 }}
						whileTap={{ scale: 0.9, rotate: 180 }}
						className="p-0.5 rounded-md hover:bg-(--bg-tertiary) text-(--text-secondary) hover:text-(--text-primary) transition-colors"
						title={`Show in ${positionSizeDisplayToken === "HBAR" ? "USDC" : "HBAR"}`}
					>
						<ArrowLeftRight size={14} />
					</motion.button>
				</div>
			);
		}
		const col = columnDefs.find((c) => c.id === colId);
		return col?.label ?? colId;
	};

	return (
		<div className="min-w-0">
			{positions.length === 0 ? (
				<div className="flex items-center justify-center py-12 text-sm text-(--text-secondary)">
					No positions found
				</div>
			) : (
				<table className="w-full min-w-[600px]">
					<thead>
						<tr className="border-b border-(--border)">
							{filteredColumns.map((colId) => (
								<th
									key={colId}
									draggable
									onDragStart={() => {
										setDragColId(colId);
										dragRef.current = colId;
									}}
									onDragEnd={() => {
										setDragColId(null);
										setDragOverColId(null);
										dragRef.current = null;
									}}
									onDragOver={(e) => {
										e.preventDefault();
										setDragOverColId(colId);
									}}
									onDrop={(e) => {
										e.preventDefault();
										if (dragRef.current) {
											reorderColumns(dragRef.current, colId);
										}
										setDragColId(null);
										setDragOverColId(null);
										dragRef.current = null;
									}}
									className={`sticky top-0 z-10 bg-(--bg-secondary) px-3 py-2.5 text-left text-xs font-medium text-(--text-secondary) uppercase tracking-wider cursor-grab active:cursor-grabbing select-none group/col transition-colors hover:bg-(--bg-tertiary) hover:text-(--text-primary) ${
										dragColId === colId ? "opacity-40" : ""
									} ${
										dragOverColId === colId && dragColId !== colId
											? "bg-(--bg-tertiary)"
											: ""
									}`}
								>
									<div className="flex items-center">
										<span className="overflow-hidden opacity-0 group-hover/col:opacity-100 transition-all duration-150 text-(--text-secondary) shrink-0">
											<GripVertical size={12} />
										</span>
										{renderHeaderContent(colId)}
									</div>
								</th>
							))}
							<th className="sticky top-0 z-10 bg-(--bg-secondary) px-2 py-2.5 w-10 text-right">
								<ColumnSettingsPopover
									columns={allColumns}
									isHidden={isHidden}
									onToggle={toggleColumn}
									onReorder={setColumnOrder}
								/>
							</th>
						</tr>
					</thead>
					<tbody>
						{positions.map((position, i) => (
							<PositionRow
								key={position.id}
								position={position}
								index={i}
								columns={filteredColumns}
								positionSizeDisplayToken={positionSizeDisplayToken}
								liquidationPrice={
									liquidationPriceByPositionId.get(position.id) ?? 0
								}
								isHistoryTab={isHistoryTab}
								onCloseClick={
									showClose && !isHistoryTab ? handleCloseClick : undefined
								}
								onClaimClick={isHistoryTab ? handleClaimClick : undefined}
							/>
						))}
					</tbody>
				</table>
			)}
			<ClosePositionModal
				position={selectedPosition}
				open={modalOpen}
				onOpenChange={handleModalOpenChange}
			/>
			<ClaimPositionModal
				position={selectedPositionForClaim}
				open={claimModalOpen}
				onOpenChange={handleClaimModalOpenChange}
			/>
		</div>
	);
}
