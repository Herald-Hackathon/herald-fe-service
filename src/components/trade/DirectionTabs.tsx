import { motion } from "framer-motion";
import type { TradeDirection } from "@/types";
import { cn } from "@/utils/cn";

interface DirectionTabsProps {
	value: TradeDirection;
	onChange: (value: TradeDirection) => void;
}

export default function DirectionTabs({ value, onChange }: DirectionTabsProps) {
	return (
		<div className="flex rounded-lg bg-(--bg-primary) p-1 gap-1 relative">
			<button
				type="button"
				onClick={() => onChange("long")}
				className={cn(
					"flex-1 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer relative z-10",
					value === "long"
						? "text-white"
						: "text-(--text-secondary) hover:text-(--text-primary)",
				)}
			>
				{value === "long" && (
					<motion.div
						layoutId="direction-bg"
						className="absolute inset-0 rounded-md bg-(--green) shadow-[0_0_15px_rgba(var(--green-rgb),0.25)]"
						style={{ zIndex: -1 }}
						transition={{ type: "spring", stiffness: 400, damping: 30 }}
					/>
				)}
				Buy | Long
			</button>
			<button
				type="button"
				onClick={() => onChange("short")}
				className={cn(
					"flex-1 px-4 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer relative z-10",
					value === "short"
						? "text-white"
						: "text-(--text-secondary) hover:text-(--text-primary)",
				)}
			>
				{value === "short" && (
					<motion.div
						layoutId="direction-bg"
						className="absolute inset-0 rounded-md bg-(--red) shadow-[0_0_15px_rgba(var(--red-rgb),0.25)]"
						style={{ zIndex: -1 }}
						transition={{ type: "spring", stiffness: 400, damping: 30 }}
					/>
				)}
				Sell | Short
			</button>
		</div>
	);
}
