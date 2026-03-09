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
		"bg-[#00b07c] text-white font-semibold hover:bg-[#00c98d] active:bg-[#009e6f] hover:shadow-[0_0_20px_rgba(0,176,124,0.4),0_0_40px_rgba(0,176,124,0.15)] shadow-[0_0_10px_rgba(0,176,124,0.2)]",
	secondary:
		"bg-(--bg-tertiary) text-(--text-primary) border border-(--border) hover:border-[rgba(0,176,124,0.3)] hover:bg-[#2a2a2a] hover:shadow-[0_0_15px_rgba(0,176,124,0.1)]",
	danger:
		"bg-[#f6465d] text-white font-semibold hover:bg-[#ff5c72] active:bg-[#e03b50] hover:shadow-[0_0_20px_rgba(246,70,93,0.4),0_0_40px_rgba(246,70,93,0.15)] shadow-[0_0_10px_rgba(246,70,93,0.2)]",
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
