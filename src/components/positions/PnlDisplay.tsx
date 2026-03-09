import { cn } from "@/utils/cn";
import { formatPercent, formatPrice } from "@/utils/format";

interface PnlDisplayProps {
	amount: number;
	roiPercent: number;
}

function formatPnlAmount(value: number): string {
	const sign = value >= 0 ? "+" : "";
	return `${sign}${formatPrice(value)} USDC`;
}

const USDC_DECIMALS = 6;

export default function PnlDisplay({ amount, roiPercent }: PnlDisplayProps) {
	const amountUnits = BigInt(Math.round(amount * 10 ** USDC_DECIMALS));
	const isPositive = amountUnits > 0n;
	const isNegative = amountUnits < 0n;
	const colorClass = isPositive
? "text-(--green) tx-glow-green"
			: isNegative
				? "text-(--red) tx-glow-red"
			: "text-(--text-secondary)";

	return (
		<div className="text-left">
			<div className={cn("text-sm font-semibold", colorClass)}>
				{formatPnlAmount(amount)}
			</div>
			<div className={cn("text-xs opacity-70", colorClass)}>
				{formatPercent(roiPercent)}
			</div>
		</div>
	);
}
