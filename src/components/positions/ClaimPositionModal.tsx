import { useEffect } from "react";
import { Loader2, Wallet } from "lucide-react";
import Button from "@/components/ui/Button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/Dialog";
import { useGetClaimableAmount } from "@/hooks/useGetClaimableAmount";
import { useLeveragedTrading } from "@/hooks/useLeveragedTrading";
import type { Position } from "@/types";
import { cn } from "@/utils/cn";
import { formatTokenAmount } from "@/utils/format";
import { formatUnits } from "viem";
import { TOKENS } from "@/constants";

function getTokenByAddress(address: `0x${string}`): {
	symbol: string;
	decimals: number;
} {
	const addr = address?.toLowerCase() ?? "";
	if (addr === TOKENS.USDC.address.toLowerCase()) {
		return { symbol: TOKENS.USDC.symbol, decimals: TOKENS.USDC.decimals };
	}
	return { symbol: TOKENS.HBAR.symbol, decimals: TOKENS.HBAR.decimals };
}

interface ClaimPositionModalProps {
	position: Position | null;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export default function ClaimPositionModal({
	position,
	open,
	onOpenChange,
}: ClaimPositionModalProps) {
	const positionId = position ? Number(position.id) : null;
	const { claimable, isLoading } = useGetClaimableAmount(
		open ? positionId : null,
	);
	const { claim, isPending, isConfirming, isSuccess, error, reset } =
		useLeveragedTrading();

	const isLong = position?.direction === "long";
	const isBusy = isPending || isConfirming;

	const { symbol, decimals } = claimable
		? getTokenByAddress(claimable.token)
		: { symbol: "—", decimals: 18 };
	const amountFormatted =
		claimable && claimable.amount > 0n
			? formatTokenAmount(
					Number(formatUnits(claimable.amount, decimals)),
					symbol,
					decimals,
				)
			: null;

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

	const handleClaim = async () => {
		if (!position) return;
		const id = Number(position.id);
		try {
			await claim(id);
		} catch {
			// error is handled via the useEffect above
		}
	};

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				if (!isBusy) onOpenChange(next);
			}}
		>
			<DialogContent
				className="claim-position-modal"
				title="Claim Position"
				disableClose={isBusy}
				description={
					position
						? `${position.pair} · ${isLong ? "Long" : "Short"} ${position.leverage.toFixed(2)}x`
						: undefined
				}
			>
				<div className="mt-4 space-y-1 rounded-lg bg-(--bg-primary)/50 p-3">
					{isLoading ? (
						<div className="flex items-center justify-center py-8 gap-2 text-(--text-secondary)">
							<Loader2 size={16} className="animate-spin" />
							<span className="text-sm">Fetching claimable amount...</span>
						</div>
					) : (
						<>
							{position && (
								<div className="flex items-center justify-between py-2.5 border-b border-(--border)/50">
									<span className="text-sm text-(--text-secondary)">
										Deposit
									</span>
									<span className="text-sm font-medium text-(--text-primary)">
										{position.depositAmount} {position.depositToken}
									</span>
								</div>
							)}
							<div className="flex items-center justify-between py-2.5">
								<span className="text-sm text-(--text-secondary)">
									Claimable Amount
								</span>
								<div
									className={cn(
										"flex items-center gap-1.5 text-sm font-bold text-(--accent)",
									)}
								>
									<Wallet size={14} />
									{amountFormatted ?? "—"}
								</div>
							</div>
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
						variant="primary"
						className="flex-1"
						onClick={handleClaim}
						disabled={
							isBusy ||
							isLoading ||
							!amountFormatted ||
							(claimable?.amount ?? 0n) === 0n
						}
					>
						{isBusy ? (
							<span className="flex items-center justify-center gap-2">
								<Loader2 size={14} className="animate-spin" />
								{isConfirming ? "Confirming..." : "Claiming..."}
							</span>
						) : (
							"Claim"
						)}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
