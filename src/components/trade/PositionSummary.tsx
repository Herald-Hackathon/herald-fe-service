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
	valueClassName,
	tooltip,
}: {
	label: string;
	value: string;
	valueClassName?: string;
	tooltip?: string;
}) {
	return (
		<div className="flex items-center justify-between py-1.5 text-xs">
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
			<span
				className={cn(
					"text-(--text-primary) font-medium",
					valueClassName,
				)}
			>
				{value}
			</span>
		</div>
	);
}

export default function PositionSummary({ data }: PositionSummaryProps) {
	const [feesExpanded, setFeesExpanded] = useState(false);

	const totalFees = data.platformFee + data.tradingFee;

	return (
		<div>
			{/* Main rows */}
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
				value={formatTokenAmount(data.positionSize, data.positionSizeUnit)}
			/>
			<SummaryRow
				label="Position Value"
				value={formatUsd(data.positionValue, 2)}
			/>

			{/* Fees section with toggle */}
			<div className="mt-1">
				<button
					type="button"
					onClick={() => setFeesExpanded((prev) => !prev)}
					className="flex w-full items-center justify-between py-1.5 text-xs cursor-pointer"
				>
					<span className="text-(--text-secondary)">Total Fees</span>
					<span className="flex items-center gap-1 text-(--text-primary) font-medium">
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
							<div className="border-t border-(--border) ml-2 pl-2 border-l">
								<SummaryRow
									label="Platform Fee"
									value={formatUsd(data.platformFee)}
									tooltip="Fee charged by the platform on each trade"
								/>
								<SummaryRow
									label="Trading Fee"
									value={formatUsd(data.tradingFee)}
									tooltip="Fee for executing the trade"
								/>
								<SummaryRow
									label="Hourly Borrow Fee"
									value={formatTokenAmount(
										data.hourlyBorrowFee,
										data.positionSizeUnit,
									)}
									tooltip="Recurring fee charged per hour for borrowed funds"
								/>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}
