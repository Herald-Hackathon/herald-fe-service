import type { PositionSummaryData } from "@/types";
import { cn } from "@/utils/cn";
import { formatPrice, formatTokenAmount, formatUsd } from "@/utils/format";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Info } from "lucide-react";
import { useState } from "react";

interface PositionSummaryProps {
	data: PositionSummaryData;
}

function SummaryRow({
	label,
	value,
	tooltip,
	indent,
}: {
	label: string;
	value: string;
	tooltip?: string;
	indent?: boolean;
}) {
	return (
		<div
			className={cn(
				"flex items-center justify-between py-1.5 text-xs",
				indent && "pl-3",
			)}
		>
			<span className="flex items-center gap-1 text-(--text-secondary)">
				{label}
				{tooltip && (
					<span className="relative group/tip">
						<Info className="size-3 opacity-50 cursor-help" />
						<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-[10px] rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
							{tooltip}
						</span>
					</span>
				)}
			</span>
			<span className="text-(--text-primary) font-medium tabular-nums">
				{value}
			</span>
		</div>
	);
}

export default function PositionSummary({ data }: PositionSummaryProps) {
	const [feesExpanded, setFeesExpanded] = useState(false);

	const totalFees = data.platformFee + data.tradingFee;

	return (
		<div className="divide-y divide-(--border)">
			{/* Main rows */}
			<div className="pb-1.5">
				<SummaryRow
					label="Entry Price"
					value={`${formatPrice(data.entryPrice)} USDC`}
				/>
				<SummaryRow
					label="Est. Liq. Price"
					value={`${formatPrice(data.estLiquidationPrice)} USDC`}
				/>
				<SummaryRow
					label="Position Size"
					value={formatTokenAmount(
						data.positionSize,
						data.positionSizeUnit,
					)}
				/>
				<SummaryRow
					label="Position Value"
					value={formatUsd(data.positionValue, 2)}
				/>
			</div>

			{/* Fees section with toggle */}
			<div className="pt-1.5">
				<button
					type="button"
					onClick={() => setFeesExpanded((prev) => !prev)}
					className="flex w-full items-center justify-between py-1.5 text-xs cursor-pointer"
				>
					<span className="text-(--text-secondary)">Total Fees</span>
					<span className="flex items-center gap-1 text-(--text-primary) font-medium tabular-nums">
						{formatUsd(totalFees)}
						<ChevronDown
							className={cn(
								"size-3 text-(--text-secondary) transition-transform duration-200",
								feesExpanded && "rotate-180",
							)}
						/>
					</span>
				</button>

				<AnimatePresence>
					{feesExpanded && (
						<motion.div
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={{ duration: 0.2 }}
							className="overflow-hidden"
						>
							<SummaryRow
								label="Platform Fee"
								value={formatUsd(data.platformFee)}
								tooltip="Fee charged by the platform on each trade"
								indent
							/>
							<SummaryRow
								label="Trading Fee"
								value={formatUsd(data.tradingFee)}
								tooltip="Fee for executing the trade"
								indent
							/>
							<SummaryRow
								label="Hourly Borrow Fee"
								value={formatTokenAmount(
									data.hourlyBorrowFee,
									data.positionSizeUnit,
								)}
								tooltip="Recurring fee charged per hour for borrowed funds"
								indent
							/>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}
