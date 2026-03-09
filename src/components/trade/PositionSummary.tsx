import { motion } from "framer-motion";
import type { PositionSummaryData } from "@/types";
import { formatPrice, formatTokenAmount, formatUsd } from "@/utils/format";

interface PositionSummaryProps {
	data: PositionSummaryData;
}

export default function PositionSummary({ data }: PositionSummaryProps) {
	const rows = [
		{
			label: "Position Size",
			value: formatTokenAmount(data.positionSize, data.positionSizeUnit),
		},
		{ label: "Position Value", value: formatUsd(data.positionValue, 2) },
		{
			label: "Entry Price",
			value: `${formatPrice(data.entryPrice)} USDC`,
		},
		{
			label: "Est. Liq. Price",
			value: `${formatPrice(data.estLiquidationPrice)} USDC`,
		},
		{ label: "Platform Fee", value: formatUsd(data.platformFee) },
		{ label: "Trading Fee", value: formatUsd(data.tradingFee) },
		{
			label: "Hourly Borrow Fee",
			value: formatTokenAmount(data.hourlyBorrowFee, data.positionSizeUnit),
		},
	];

	return (
		<div className="space-y-1.5">
			{rows.map((row, i) => (
				<motion.div
					key={row.label}
					initial={{ opacity: 0, x: -10 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: i * 0.03 }}
					className="flex items-center justify-between text-sm py-1"
				>
					<span className="text-(--text-secondary)">{row.label}</span>
					<span className="text-(--text-primary) font-medium">
						{row.value}
					</span>
				</motion.div>
			))}
		</div>
	);
}
