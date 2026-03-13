import Input from "@/components/ui/Input";
import { cn } from "@/utils/cn";
import { prettyNumber } from "@/utils/format";

interface DepositAmountInputProps {
	value: string;
	onChange: (value: string) => void;
	onMax?: () => void;
	maxDeposit?: number;
	tokenSymbol?: string;
	exceedsMax?: boolean;
}

export default function DepositAmountInput({
	value,
	onChange,
	onMax,
	maxDeposit,
	tokenSymbol,
	exceedsMax,
}: DepositAmountInputProps) {
	return (
		<div className="space-y-1.5">
			<span className="text-xs text-(--text-secondary) uppercase tracking-wider">
				Deposit Amount
			</span>
			<Input
				type="number"
				placeholder="0.00"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				min="0"
				step="any"
				className={cn(exceedsMax && "border-(--red) focus:border-(--red)")}
				suffix={
					<button
						type="button"
						onClick={onMax}
						className="text-xs font-bold text-(--green) hover:text-(--green-bright) tx-glow-green transition-colors cursor-pointer"
					>
						MAX
					</button>
				}
			/>
			{maxDeposit !== undefined && (
				<div
					className={cn(
						"flex items-center justify-between text-[11px]",
						exceedsMax ? "text-(--red)" : "text-(--text-secondary)",
					)}
				>
					{exceedsMax ? (
						<span>Exceeds max deposit for this leverage level</span>
					) : (
						<span />
					)}
					<span>
						Deposit Limit: {prettyNumber(maxDeposit)} {tokenSymbol}
					</span>
				</div>
			)}
		</div>
	);
}
