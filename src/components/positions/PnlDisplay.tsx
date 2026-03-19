import {
	useState,
	useRef,
	useCallback,
	useLayoutEffect,
	useEffect,
} from "react";
import { createPortal } from "react-dom";
import { Info } from "lucide-react";
import { cn } from "@/utils/cn";
import { formatPercent, formatPrice } from "@/utils/format";

interface PnlDisplayProps {
	amount: number;
	roiPercent: number;
	realizedPnlUsdc?: number;
	realizedFeeUsdc?: number;
	realizedOnly?: boolean;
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

const USDC_DECIMALS = 6;

export default function PnlDisplay({
	amount,
	roiPercent,
	realizedPnlUsdc,
	realizedFeeUsdc,
	realizedOnly = false,
}: PnlDisplayProps) {
	const [showPopover, setShowPopover] = useState(false);
	const [popoverPos, setPopoverPos] = useState({ top: 0, left: 0 });
	const triggerRef = useRef<HTMLDivElement>(null);
	const popoverRef = useRef<HTMLDivElement>(null);

	const displayAmount = realizedOnly
		? (realizedPnlUsdc ?? 0) - (realizedFeeUsdc ?? 0)
		: amount;
	const amountUnits = BigInt(Math.round(displayAmount * 10 ** USDC_DECIMALS));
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
		setPopoverPos({
			top: rect.top - 8,
			left: rect.left + rect.width / 2,
		});
	}, []);

	useLayoutEffect(() => {
		if (showPopover) updatePosition();
	}, [showPopover, updatePosition]);

	useEffect(() => {
		if (!showPopover) return;
		const handleClickOutside = (e: MouseEvent) => {
			if (
				triggerRef.current?.contains(e.target as Node) ||
				popoverRef.current?.contains(e.target as Node)
			)
				return;
			setShowPopover(false);
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [showPopover]);

	const hasPopover = realizedPnlUsdc !== undefined;

	return (
		<div ref={triggerRef} className="text-left">
			<div
				className={cn(
					"text-sm font-semibold",
					colorClass,
					hasPopover &&
						"cursor-pointer underline decoration-dashed underline-offset-[3px]",
				)}
				onClick={hasPopover ? () => setShowPopover((p) => !p) : undefined}
			>
				{formatPnlAmount(displayAmount)}
			</div>
			<div
				className={cn(
					"text-xs opacity-70",
					colorClass,
					hasPopover &&
						"cursor-pointer underline decoration-dashed underline-offset-[3px]",
				)}
				onClick={hasPopover ? () => setShowPopover((p) => !p) : undefined}
			>
				{formatPercent(roiPercent)}
			</div>

			{hasPopover &&
				showPopover &&
				createPortal(
					<div
						ref={popoverRef}
						className="fixed z-9999 w-72 -translate-x-1/2 -translate-y-full bg-(--bg-secondary) border border-(--border) rounded-lg shadow-lg py-2 px-3"
						style={{ top: popoverPos.top, left: popoverPos.left }}
					>
						{realizedOnly ? (
							<>
								<div
									className="pb-1.5 mb-0.5"
									style={{ borderBottom: "1px dashed var(--border)" }}
								>
									<span className="text-xs font-semibold text-(--text-primary)">
										Realized PnL
									</span>
								</div>
								<div className="flex items-center justify-between py-1.5">
									<span className="flex items-center gap-1  text-xs text-(--text-secondary) underline decoration-dashed underline-offset-[3px]">
										Closed PnL
										<span className="relative group/tip">
											<Info className="size-3 opacity-50 cursor-help" />
											<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-[10px] rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
												Profit or loss from the closed position before fees
											</span>
										</span>
									</span>
									<span
										className={cn(
											"text-xs font-semibold",
											getPnlColorClass(realizedPnlUsdc ?? 0),
										)}
									>
										{formatPnlAmount(realizedPnlUsdc ?? 0)}
									</span>
								</div>
								<div
									className="flex items-center justify-between py-1.5"
									style={{ borderBottom: "1px dashed var(--border)" }}
								>
									<span className="flex items-center gap-1  text-xs text-(--text-secondary) underline decoration-dashed underline-offset-[3px]">
										Total Fees
										<span className="relative group/tip">
											<Info className="size-3 opacity-50 cursor-help" />
											<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-[10px] rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
												Total fees paid including trading, platform, and borrow
												fees
											</span>
										</span>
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
								<p className="text-[10px] text-(--text-secondary) pt-2 leading-relaxed opacity-70">
									Fee calculations may not include rebates. In exceptional
									circumstances, fees charged after a position is closed may not
									be reflected.
								</p>
							</>
						) : (
							<>
								<div
									className="flex items-center justify-between py-1.5"
									style={{ borderBottom: "1px dashed var(--border)" }}
								>
									<span className="flex items-center gap-1 text-xs text-(--text-secondary) underline decoration-dashed underline-offset-[3px]">
										Realized PnL
										<span className="relative group/tip">
											<Info className="size-3 opacity-50 cursor-help" />
											<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-[10px] rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
												Profit or loss already recorded, including fees paid and
												any finalized gains or losses
											</span>
										</span>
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
									<span className="flex items-center gap-1 text-xs text-(--text-secondary) underline decoration-dashed underline-offset-[3px]">
										Unrealized PnL
										<span className="relative group/tip">
											<Info className="size-3 opacity-50 cursor-help" />
											<span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-[10px] rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
												Estimated profit or loss of your position based on the
												current market price and entry price
											</span>
										</span>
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
							</>
						)}
						<div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-(--border)" />
					</div>,
					document.body,
				)}
		</div>
	);
}
