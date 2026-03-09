import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { Position } from "@/types";
import { cn } from "@/utils/cn";
import { formatDate, formatPrice } from "@/utils/format";
import PnlDisplay from "./PnlDisplay";

interface PositionRowProps {
	position: Position;
	index: number;
	showClose?: boolean;
	showLiquidationPrice?: boolean;
	isHistoryTab?: boolean;
	positionSizeDisplayToken: "HBAR" | "USDC";
	liquidationPrice: number;
	onCloseClick?: (position: Position) => void;
}

export default function PositionRow({
	position,
	index,
	showClose = true,
	showLiquidationPrice = true,
	isHistoryTab = false,
	positionSizeDisplayToken,
	liquidationPrice,
	onCloseClick,
}: PositionRowProps) {
	const displayAmount =
		positionSizeDisplayToken === "HBAR"
			? position.positionSizeHbar
			: position.positionSizeUsdc;
	const isLong = position.direction === "long";

	return (
		<motion.tr
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: index * 0.05, duration: 0.2 }}
			className="border-b border-(--border) hover:bg-(--bg-tertiary) transition-colors"
		>
				{isHistoryTab && (
					<td className="px-3 py-3 text-sm">
						<div className="flex flex-col gap-0.5">
							<span
								className={cn(
									"font-semibold uppercase",
									position.status === "liquidated"
										? "text-(--red)"
										: "text-(--text-primary)",
								)}
							>
								{position.status === "liquidated" ? "Liquidated" : "Closed"}
							</span>
							{position.closedAt && (
								<span className="text-xs text-(--text-secondary)">
									{formatDate(position.closedAt)}
								</span>
							)}
						</div>
					</td>
				)}
				<td className="px-3 py-3 text-sm">
					<div className="font-medium text-(--text-primary)">{position.pair}</div>
					<Badge variant={isLong ? "green" : "red"}>
						{isLong ? "Long" : "Short"} {position.leverage}x
					</Badge>
				</td>
				<td className="px-3 py-3 text-sm">
					<div
						className={cn(
							"text-xs font-semibold",
							isLong ? "text-(--green)" : "text-(--red)",
						)}
					>
						{formatPrice(displayAmount)} {positionSizeDisplayToken}
					</div>
				</td>
				<td className="px-3 py-3 text-sm text-(--text-primary)">
					{position.depositAmount} {position.depositToken}
				</td>
				<td className="px-3 py-3 text-sm text-(--text-primary)">
					{formatPrice(position.entryPrice)}
				</td>
				{showLiquidationPrice && (
					<td className="px-3 py-3 text-sm text-(--red)">
						{formatPrice(liquidationPrice)}
					</td>
				)}
				<td className="px-3 py-3">
					<PnlDisplay amount={position.pnlNet} roiPercent={position.pnlPercent} />
				</td>
				<td className="px-3 py-3">
					{showClose && position.status === "open" && (
						<Button
							variant="danger"
							size="sm"
							onClick={() => onCloseClick?.(position)}
						>
							Close
						</Button>
					)}
				</td>
			</motion.tr>
	);
}
