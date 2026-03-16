import type { ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	loading?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
	primary:
		"bg-(--green) text-white font-semibold hover:bg-(--green-bright) active:brightness-90 hover:shadow-[var(--glow-green)] shadow-[0_0_10px_rgba(var(--green-rgb),0.2)]",
	secondary:
		"bg-(--bg-tertiary) text-(--text-primary) border border-(--border) hover:border-(--border-hover) hover:brightness-95 hover:shadow-[var(--hover-shadow)]",
	danger:
		"bg-(--red) text-white font-semibold hover:bg-(--red-bright) active:brightness-90 hover:shadow-[var(--glow-red)] shadow-[0_0_10px_rgba(var(--red-rgb),0.2)]",
	ghost:
		"bg-transparent text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary)",
};

const sizeStyles: Record<ButtonSize, string> = {
	sm: "px-3 py-1.5 text-xs",
	md: "px-4 py-2 text-sm",
	lg: "px-6 py-3 text-base",
};

const loaderSizes: Record<ButtonSize, number> = {
	sm: 12,
	md: 14,
	lg: 16,
};

export default function Button({
	variant = "primary",
	size = "md",
	className,
	disabled,
	loading = false,
	children,
	...props
}: ButtonProps) {
	const isDisabled = disabled || loading;

	return (
		<motion.button
			whileHover={isDisabled ? undefined : { scale: 1.02 }}
			whileTap={isDisabled ? undefined : { scale: 0.97 }}
			transition={{ type: "spring", stiffness: 400, damping: 17 }}
			className={cn(
				"rounded-lg font-medium transition-all duration-200 cursor-pointer inline-flex items-center justify-center gap-2",
				"disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none",
				variantStyles[variant],
				sizeStyles[size],
				className,
			)}
			disabled={isDisabled}
			{...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
		>
			{loading && (
				<Loader2
					size={loaderSizes[size]}
					className="animate-spin shrink-0"
				/>
			)}
			{children}
		</motion.button>
	);
}
