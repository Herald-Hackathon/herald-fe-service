import { cn } from "@/utils/cn";

type BadgeVariant = "green" | "red" | "neutral";

interface BadgeProps {
	variant?: BadgeVariant;
	children: React.ReactNode;
	className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
	green:
		"bg-(--green-dim) text-(--green) border border-(--green)/20 shadow-[0_0_8px_rgba(var(--green-rgb),0.1)]",
	red:
		"bg-(--red-dim) text-(--red) border border-(--red)/20 shadow-[0_0_8px_rgba(var(--red-rgb),0.1)]",
	neutral:
		"bg-(--bg-tertiary) text-(--text-secondary) border border-(--border)",
};

export default function Badge({
	variant = "neutral",
	children,
	className,
}: BadgeProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold",
				variantStyles[variant],
				className,
			)}
		>
			{children}
		</span>
	);
}
