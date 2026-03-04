import { useEffect } from "react";
import { Loader2, TrendingDown, TrendingUp } from "lucide-react";
import Button from "@/components/ui/Button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/Dialog";
import { useGetEstimatedProfit } from "@/hooks/useGetEstimatedProfit";
import { useLeveragedTrading } from "@/hooks/useLeveragedTrading";
import type { Position } from "@/types";
import { cn } from "@/utils/cn";
import { formatPrice } from "@/utils/format";
import { formatUnits } from "viem";

interface ClosePositionModalProps {
	position: Position | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

function ProfitRow({
	label,
	value,
	valueClassName,
}: {
	label: string;
	value: string;
	valueClassName?: string;
}) {
	return (
		<div className="flex items-center justify-between py-2 border-b border-(--border) last:border-0">
			<span className="text-sm text-(--text-secondary)">{label}</span>
			<span className={cn("text-sm font-medium text-(--text-primary)", valueClassName)}>
				{value}
			</span>
		</div>
	);
}

export default function ClosePositionModal({
	position,
	open,
	onOpenChange,
}: ClosePositionModalProps) {
	const positionId = position ? Number(position.id) : null;
	const { profit, isLoading } = useGetEstimatedProfit(open ? positionId : null);
	const { closeLong, closeShort, isPending, isConfirming, isSuccess, error, reset } =
		useLeveragedTrading();

	console.log("profit", profit);

	const isLong = position?.direction === "long";
	const isBusy = isPending || isConfirming;

	const profitUsdc = profit ? Number(formatUnits(profit.profitUsdc, 6)) : null;
	const currentPrice = profit ? Number(formatUnits(profit.currentPrice, 18)) : null;
	const entryPrice = profit ? Number(formatUnits(profit.entryPrice, 18)) : null;

	const isProfitable = profitUsdc !== null && profitUsdc >= 0;

	useEffect(() => {
		if (isSuccess) {
			reset();
			onOpenChange(false);
		}
	}, [isSuccess, onOpenChange, reset]);

	useEffect(() => {
		if (error) {
			reset();
		}
	}, [error, reset]);

	const handleClose = async () => {
		if (!position) return;
		const id = Number(position.id);
		try {
			if (isLong) {
				await closeLong(id);
			} else {
				await closeShort(id);
			}
		} catch {
			// error is handled via the useEffect above
		}
	};

	return (
		<Dialog open={open} onOpenChange={(next) => { if (!isBusy) onOpenChange(next); }}>
		<DialogContent
			className="close-position-modal"
			title="Close Position"
			disableClose={isBusy}
			description={
					position
						? `${position.pair} · ${isLong ? "Long" : "Short"} ${position.leverage.toFixed(2)}x`
						: undefined
				}
			>
				<div className="mt-4 space-y-1">
					{isLoading ? (
						<div className="flex items-center justify-center py-8 gap-2 text-(--text-secondary)">
							<Loader2 size={16} className="animate-spin" />
							<span className="text-sm">Fetching position details…</span>
						</div>
					) : (
						<>
							{entryPrice !== null && (
								<ProfitRow
									label="Entry Price"
									value={`$${formatPrice(entryPrice, 4)}`}
								/>
							)}
							{currentPrice !== null && (
								<ProfitRow
									label="Current Price"
									value={`$${formatPrice(currentPrice, 4)}`}
								/>
							)}
							<ProfitRow
								label="Deposit"
								value={
									position
										? `${position.depositAmount.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 })} USDC`
										: "—"
								}
							/>
							{profitUsdc !== null && (
								<div className="flex items-center justify-between py-2">
									<span className="text-sm text-(--text-secondary)">
										Estimated P&amp;L
									</span>
									<div
										className={cn(
											"flex items-center gap-1 text-sm font-semibold",
											isProfitable ? "text-(--green)" : "text-(--red)",
										)}
									>
										{isProfitable ? (
											<TrendingUp size={14} />
										) : (
											<TrendingDown size={14} />
										)}
										{isProfitable ? "+" : ""}
										{profitUsdc.toLocaleString("en-US", {
											minimumFractionDigits: 4,
											maximumFractionDigits: 4,
										})}{" "}
										USDC
									</div>
								</div>
							)}
						</>
					)}
				</div>

				<div className="flex gap-3 mt-6">
					<DialogClose asChild disabled={isBusy}>
						<Button variant="secondary" className="flex-1" disabled={isBusy}>
							Cancel
						</Button>
					</DialogClose>
					<Button
						variant="danger"
						className="flex-1"
						onClick={handleClose}
						disabled={isBusy || isLoading}
					>
						{isBusy ? (
							<span className="flex items-center justify-center gap-2">
								<Loader2 size={14} className="animate-spin" />
								{isConfirming ? "Confirming…" : "Closing…"}
							</span>
						) : (
							"Close Position"
						)}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
