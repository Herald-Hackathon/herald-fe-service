import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { Position } from "@/types";
import { cn } from "@/utils/cn";
import { formatPrice } from "@/utils/format";
import PnlDisplay from "./PnlDisplay";

interface PositionRowProps {
	position: Position;
	showClose?: boolean;
	showLiquidationPrice?: boolean;
	positionSizeDisplayToken: "HBAR" | "USDC";
	liquidationPrice: number;
	onCloseClick?: (position: Position) => void;
}

export default function PositionRow({
	position,
	showClose = true,
	showLiquidationPrice = true,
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
		<tr className="border-b border-(--border) hover:bg-(--bg-tertiary)/50 transition-colors">
				<td className="px-3 py-3 text-sm">
					<div className="font-medium text-(--text-primary)">{position.pair}</div>
					<Badge variant={isLong ? "green" : "red"}>
						{isLong ? "Long" : "Short"} {position.leverage}x
					</Badge>
				</td>
				<td className="px-3 py-3 text-sm">
					<div
						className={cn(
							"text-xs font-medium",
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
					<td className="px-3 py-3 text-sm text-(--text-primary)">
						{formatPrice(liquidationPrice)}
					</td>
				)}
				<td className="px-3 py-3">
					<PnlDisplay net={position.pnlNet} gross={position.pnlGross} />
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
			</tr>
	);
}
