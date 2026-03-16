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
						<span className="absolute bottom-full left-1/2 -translate-x-1/2 mt-1.5 px-2 py-1 text-[10px] rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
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
					value={formatTokenAmount(data.positionSize, data.positionSizeUnit)}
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
					className="flex w-full group/fees items-center py-1.5 text-xs cursor-pointer"
				>
					<span className="flex-1 text-left text-(--text-secondary)">
						Total Fees
					</span>
					<div
						className={cn(
							"transition-transform duration-200 flex flex-col items-center",
							feesExpanded && "rotate-180",
						)}
					>
						<motion.div
							animate={{
								opacity: [0.4, 1, 0.4],
								y: [0, 5, 0],
							}}
							transition={{
								duration: 1.2,
								repeat: Infinity,
								ease: "easeInOut",
								times: [0, 0.5, 1],
							}}
						>
							<ChevronDown
								strokeWidth={2.5}
								size={16}
								className="text-(--text-primary) group-hover/fees:text-(--green)"
							/>
						</motion.div>
						<motion.div
							className="-mt-2.25"
							animate={{
								opacity: [0.4, 1, 0.4],
								y: [0, 4, 0],
							}}
							transition={{
								duration: 1.2,
								repeat: Infinity,
								ease: "easeInOut",
								times: [0, 0.5, 1],
								delay: 0.15,
							}}
						>
							<ChevronDown
								strokeWidth={2.5}
								size={16}
								className="text-(--text-primary) group-hover/fees:text-(--green)"
							/>
						</motion.div>
					</div>
					<span className="flex-1 text-right text-(--text-primary) font-medium tabular-nums">
						{formatUsd(totalFees)}
					</span>
				</button>

				<AnimatePresence>
					{feesExpanded && (
						<motion.div
							initial={{ height: 0, opacity: 0 }}
							animate={{
								height: "auto",
								opacity: 1,
								overflow: "visible",
							}}
							exit={{ height: 0, opacity: 0, overflow: "hidden" }}
							transition={{ duration: 0.2 }}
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
								value={
									data.hourlyBorrowFee === 0 && data.positionSize > 0
										? `<0.000001 ${data.positionSizeUnit}`
										: formatTokenAmount(
												data.hourlyBorrowFee,
												data.positionSizeUnit,
											)
								}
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
