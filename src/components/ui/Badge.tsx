import { cn } from "@/utils/cn";

type BadgeVariant = "green" | "red" | "neutral";

interface BadgeProps {
	variant?: BadgeVariant;
	children: React.ReactNode;
	className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
	green:
		"bg-(--green-dim) text-[#00b07c] border border-[#00b07c]/20 shadow-[0_0_8px_rgba(0,176,124,0.1)]",
	red:
		"bg-(--red-dim) text-[#f6465d] border border-[#f6465d]/20 shadow-[0_0_8px_rgba(246,70,93,0.1)]",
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
