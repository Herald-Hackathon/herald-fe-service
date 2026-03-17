import Button from "@/components/ui/Button";
import type { TradeDirection } from "@/types";

interface SubmitButtonProps {
	direction: TradeDirection;
	disabled?: boolean;
	loading?: boolean;
	onClick?: () => void;
}

export default function SubmitButton({
	direction,
	disabled,
	loading,
	onClick,
}: SubmitButtonProps) {
	const label =
		direction === "long" ? "Open Long Position" : "Open Short Position";

	return (
		<Button
			variant={direction === "long" ? "primary" : "danger"}
			size="lg"
			className="w-full"
			disabled={disabled || loading}
			onClick={onClick}
		>
			{loading ? (
				<span className="flex items-center justify-center gap-2">
					<svg
						className="animate-spin h-4 w-4"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<circle
							className="opacity-25"
							cx="12"
							cy="12"
							r="10"
							stroke="currentColor"
							strokeWidth="4"
						/>
						<path
							className="opacity-75"
							fill="currentColor"
							d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
						/>
					</svg>
					Loading…
				</span>
			) : (
				label
			)}
		</Button>
	);
}
