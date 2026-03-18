import { memo } from "react";
import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { Position } from "@/types";
import { cn } from "@/utils/cn";
import {
	formatDate,
	formatPrice,
	getHederaExplorerTxUrl,
} from "@/utils/format";
import PnlDisplay from "./PnlDisplay";
import { ExternalLink } from "lucide-react";

interface PositionRowProps {
	position: Position;
	index: number;
	columns: string[];
	positionSizeDisplayToken: "HBAR" | "USDC";
	liquidationPrice: number;
	isHistoryTab?: boolean;
	onCloseClick?: (position: Position) => void;
	onClaimClick?: (position: Position) => void;
}

export default memo(function PositionRow({
	position,
	index,
	columns,
	positionSizeDisplayToken,
	liquidationPrice,
	isHistoryTab = false,
	onCloseClick,
	onClaimClick,
}: PositionRowProps) {
	const displayAmount =
		positionSizeDisplayToken === "HBAR"
			? position.positionSizeHbar
			: position.positionSizeUsdc;
	const isLong = position.direction === "long";

	const renderCell = (colId: string) => {
		switch (colId) {
			case "type":
				return (
					<td key={colId} className="pl-6 px-3 py-3 text-sm">
						<div className="flex flex-col gap-0.5">
							<span
								className={cn(
									"font-semibold uppercase",
									position.status === "liquidated"
										? "text-(--red)"
										: position.status === "claimed"
											? "text-(--accent)"
											: "text-(--text-primary)",
								)}
							>
								{position.status === "liquidated"
									? "Liquidated"
									: position.status === "claimed"
										? "Claimed"
										: "Closed"}
							</span>
							{position.status === "liquidated" && onClaimClick && (
								<Button
									variant="primary"
									size="sm"
									onClick={() => onClaimClick(position)}
								>
									Claim
								</Button>
							)}
						</div>
					</td>
				);
			case "pair":
				return (
					<td key={colId} className="pl-6 px-3 py-3 text-sm">
						<div className="font-medium text-(--text-primary)">
							{position.pair}
						</div>
						<Badge variant={isLong ? "green" : "red"}>
							{isLong ? "Long" : "Short"} {position.leverage}x
						</Badge>
					</td>
				);
			case "size":
				return (
					<td key={colId} className="pl-6 px-3 py-3 text-sm">
						<div
							className={cn(
								"text-sm font-semibold",
								isLong ? "text-(--green)" : "text-(--red)",
							)}
						>
							{formatPrice(displayAmount)} {positionSizeDisplayToken}
						</div>
					</td>
				);
			case "deposit":
				return (
					<td
						key={colId}
						className="pl-6 px-3 py-3 text-sm text-(--text-primary)"
					>
						{position.depositAmount} {position.depositToken}
					</td>
				);
			case "entryPrice":
				return (
					<td
						key={colId}
						className="pl-6 px-3 py-3 text-sm text-(--text-primary)"
					>
						{formatPrice(position.entryPrice)}
					</td>
				);
			case "exitPrice":
				return (
					<td
						key={colId}
						className="pl-6 px-3 py-3 text-sm text-(--text-primary)"
					>
						{position.exitPrice != null ? formatPrice(position.exitPrice) : "—"}
					</td>
				);
			case "estLiqPrice":
				return (
					<td key={colId} className="pl-6 px-3 py-3 text-sm text-orange-500">
						{formatPrice(liquidationPrice)}
					</td>
				);
			case "pnl": {
				const netRealized = position.realizedPnlUsdc - position.realizedFeeUsdc;
				const depositInUsdc =
					position.depositToken === "USDC"
						? position.depositAmount
						: position.depositAmount * position.entryPrice;
				const realizedRoiPercent =
					isHistoryTab && depositInUsdc > 0
						? (netRealized / depositInUsdc) * 100
						: position.pnlPercent;
				return (
					<td key={colId} className="pl-6 px-3 py-3">
						<PnlDisplay
							amount={position.pnlNet}
							roiPercent={realizedRoiPercent}
							realizedPnlUsdc={position.realizedPnlUsdc}
							realizedFeeUsdc={position.realizedFeeUsdc}
							realizedOnly={isHistoryTab}
						/>
					</td>
				);
			}
			case "openClose":
				return (
					<td key={colId} className="pl-6 px-3 py-3 text-sm">
						<div className="flex flex-col gap-1.5">
							<div className="flex items-center gap-1.5 flex-wrap">
								<span className="text-(--text-secondary) text-xs">
									{formatDate(position.openedAt)}
								</span>
								{position.openTxHash && (
									<a
										href={getHederaExplorerTxUrl(position.openTxHash)}
										target="_blank"
										rel="noopener noreferrer"
										className="p-0.5 rounded hover:bg-(--bg-tertiary) text-(--text-secondary) hover:text-(--accent) transition-colors"
										title="View on block explorer"
									>
										<ExternalLink size={14} />
									</a>
								)}
							</div>
							{position.closedAt != null && (
								<div className="flex items-center gap-1.5 flex-wrap">
									<span className="text-(--text-secondary) text-xs">
										{formatDate(position.closedAt)}
									</span>
									{position.closeTxHash && (
										<a
											href={getHederaExplorerTxUrl(position.closeTxHash)}
											target="_blank"
											rel="noopener noreferrer"
											className="p-0.5 rounded hover:bg-(--bg-tertiary) text-(--text-secondary) hover:text-(--accent) transition-colors"
											title="View on block explorer"
										>
											<ExternalLink size={14} />
										</a>
									)}
								</div>
							)}
						</div>
					</td>
				);
			case "action":
				return (
					<td key={colId} className="pl-6 px-3 py-3">
						{position.status === "open" && (
							<Button
								variant="danger"
								size="sm"
								onClick={() => onCloseClick?.(position)}
							>
								Close
							</Button>
						)}
					</td>
				);
			default:
				return null;
		}
	};

	return (
		<motion.tr
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: index * 0.05, duration: 0.2 }}
			className="border-b border-(--border) hover:bg-(--bg-tertiary) transition-colors"
		>
			{columns.map(renderCell)}
			<td className="w-10 pl-6" />
		</motion.tr>
	);
});
