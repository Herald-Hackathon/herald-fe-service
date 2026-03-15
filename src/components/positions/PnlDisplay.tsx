import { useState, useRef, useCallback, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils/cn";
import { formatPercent, formatPrice } from "@/utils/format";

interface PnlDisplayProps {
	amount: number;
	roiPercent: number;
	realizedPnlUsdc?: number;
	realizedFeeUsdc?: number;
}

function formatPnlAmount(value: number): string {
	const sign = value >= 0 ? "+" : "";
	return `${sign}${formatPrice(value)} USDC`;
}

function getPnlColorClass(value: number): string {
	if (value > 0) return "text-(--green)";
	if (value < 0) return "text-(--red)";
	return "text-(--text-primary)";
}

const dashedUnderline: React.CSSProperties = {
	textDecoration: "underline",
	textDecorationStyle: "dashed",
	textUnderlineOffset: "3px",
};

const USDC_DECIMALS = 6;

export default function PnlDisplay({
	amount,
	roiPercent,
	realizedPnlUsdc,
	realizedFeeUsdc,
}: PnlDisplayProps) {
	const [showTooltip, setShowTooltip] = useState(false);
	const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });
	const triggerRef = useRef<HTMLDivElement>(null);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const amountUnits = BigInt(Math.round(amount * 10 ** USDC_DECIMALS));
	const isPositive = amountUnits > 0n;
	const isNegative = amountUnits < 0n;
	const colorClass = isPositive
		? "text-(--green) tx-glow-green"
		: isNegative
			? "text-(--red) tx-glow-red"
			: "";

	const updatePosition = useCallback(() => {
		if (!triggerRef.current) return;
		const rect = triggerRef.current.getBoundingClientRect();
		setTooltipPos({
			top: rect.top - 8,
			left: rect.left + rect.width / 2,
		});
	}, []);

	useLayoutEffect(() => {
		if (showTooltip) updatePosition();
	}, [showTooltip, updatePosition]);

	const handleMouseEnter = () => {
		if (timeoutRef.current) clearTimeout(timeoutRef.current);
		setShowTooltip(true);
	};

	const handleMouseLeave = () => {
		timeoutRef.current = setTimeout(() => setShowTooltip(false), 150);
	};

	const hasTooltip = realizedPnlUsdc !== undefined;

	return (
		<div
			ref={triggerRef}
			className="text-left"
			onMouseEnter={hasTooltip ? handleMouseEnter : undefined}
			onMouseLeave={hasTooltip ? handleMouseLeave : undefined}
		>
			<div
				className={cn("text-sm font-semibold", colorClass)}
				style={hasTooltip ? { ...dashedUnderline, cursor: "default" } : undefined}
			>
				{formatPnlAmount(amount)}
			</div>
			<div
				className={cn("text-xs opacity-70", colorClass)}
				style={hasTooltip ? { ...dashedUnderline, cursor: "default" } : undefined}
			>
				{formatPercent(roiPercent)}
			</div>

			{hasTooltip &&
				showTooltip &&
				createPortal(
					<div
						className="fixed z-9999 w-64 -translate-x-1/2 -translate-y-full bg-(--bg-secondary) border border-(--border) rounded-lg shadow-lg py-2 px-3"
						style={{ top: tooltipPos.top, left: tooltipPos.left }}
						onMouseEnter={handleMouseEnter}
						onMouseLeave={handleMouseLeave}
					>
						<div
							className="flex items-center justify-between py-1.5"
							style={{ borderBottom: "1px dashed var(--border)" }}
						>
							<span
								className="text-xs text-(--text-secondary) cursor-help"
								style={dashedUnderline}
								title="Profit or loss already recorded, including fees paid and any finalized gains or losses"
							>
								Realized PnL
							</span>
							<span
								className={cn(
									"text-xs font-semibold",
									getPnlColorClass(-(realizedFeeUsdc ?? 0)),
								)}
							>
								{formatPnlAmount(-(realizedFeeUsdc ?? 0))}
							</span>
						</div>
						<div className="flex items-center justify-between py-1.5">
							<span
								className="text-xs text-(--text-secondary) cursor-help"
								style={dashedUnderline}
								title="Estimated profit or loss of your position based on the current market price and entry price"
							>
								Unrealized PnL
							</span>
							<span
								className={cn(
									"text-xs font-semibold",
									getPnlColorClass(amount),
								)}
							>
								{formatPnlAmount(amount)}
							</span>
						</div>
						<div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-(--border)" />
					</div>,
					document.body,
				)}
		</div>
	);
}
