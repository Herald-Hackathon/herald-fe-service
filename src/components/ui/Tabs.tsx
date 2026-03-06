import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface Tab {
	label: string;
	value: string;
}

interface TabsProps {
	tabs: Tab[];
	value: string;
	onChange: (value: string) => void;
	variant?: "default" | "pill";
	className?: string;
}

export default function Tabs({
	tabs,
	value,
	onChange,
	variant = "default",
	className,
}: TabsProps) {
	return (
		<div
			className={cn(
				"flex relative",
				variant === "pill" && "rounded-lg bg-(--bg-primary) p-1 gap-1",
				variant === "default" && "border-b border-(--border) gap-4",
				className,
			)}
		>
			{tabs.map((tab) => (
				<button
					key={tab.value}
					type="button"
					onClick={() => onChange(tab.value)}
					className={cn(
						"relative text-sm font-medium transition-colors duration-200 cursor-pointer",
						variant === "pill" && [
							"flex-1 px-4 py-2 rounded-md z-10",
							tab.value === value
								? "text-(--text-primary)"
								: "text-(--text-secondary) hover:text-(--text-primary)",
						],
						variant === "default" && [
							"pb-2 px-1",
							tab.value === value
								? "text-(--text-primary)"
								: "text-(--text-secondary) hover:text-(--text-primary)",
						],
					)}
				>
					{tab.label}
					{tab.value === value && variant === "pill" && (
						<motion.div
							layoutId="tab-pill"
							className="absolute inset-0 rounded-md bg-(--bg-tertiary) shadow-[0_0_10px_rgba(0,176,124,0.08)]"
							style={{ zIndex: -1 }}
							transition={{
								type: "spring",
								stiffness: 400,
								damping: 30,
							}}
						/>
					)}
					{tab.value === value && variant === "default" && (
						<motion.div
							layoutId="tab-underline"
							className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00b07c] shadow-[0_0_8px_rgba(0,176,124,0.5)]"
							transition={{
								type: "spring",
								stiffness: 400,
								damping: 30,
							}}
						/>
					)}
				</button>
			))}
		</div>
	);
}
