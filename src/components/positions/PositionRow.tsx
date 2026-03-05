import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { Position } from "@/types";
import { formatPrice } from "@/utils/format";
import PnlDisplay from "./PnlDisplay";

interface PositionRowProps {
	position: Position;
	showClose?: boolean;
	positionSizeDisplayToken: "HBAR" | "USDC";
	liquidationPrice: number;
	onCloseClick?: (position: Position) => void;
}

export default function PositionRow({
	position,
	showClose = true,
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
				<td className="px-3 py-3 text-sm text-(--text-primary)">
					<div className="text-xs text-(--text-secondary)">
						{formatPrice(displayAmount)} {positionSizeDisplayToken}
					</div>
				</td>
				<td className="px-3 py-3 text-sm text-(--text-primary)">
					{position.depositAmount} {position.depositToken}
				</td>
				<td className="px-3 py-3 text-sm text-(--text-primary)">
					{formatPrice(position.entryPrice)}
				</td>
				<td className="px-3 py-3 text-sm text-(--text-primary)">
					{formatPrice(liquidationPrice)}
				</td>
				<td className="px-3 py-3">
					<PnlDisplay net={position.pnlNet} gross={position.pnlGross} />
				</td>
				<td className="px-3 py-3 text-sm">
					<Badge
						variant={
							position.status === "open"
								? "green"
								: position.status === "liquidated"
									? "red"
									: "neutral"
						}
					>
						{position.status.charAt(0).toUpperCase() + position.status.slice(1)}
					</Badge>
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
