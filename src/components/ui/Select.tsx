import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/utils/cn";

interface SelectOption {
	label: string;
	value: string;
}

interface SelectProps {
	options: SelectOption[];
	value: string;
	onChange: (value: string) => void;
	className?: string;
	placeholder?: string;
}

export default function Select({
	options,
	value,
	onChange,
	className,
	placeholder = "Select...",
}: SelectProps) {
	const [isOpen, setIsOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	const selectedOption = options.find((o) => o.value === value);

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	return (
		<div ref={ref} className={cn("relative", className)}>
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				className={cn(
					"flex items-center justify-between gap-2 w-full rounded-lg border border-(--border) bg-(--bg-primary) px-3 py-2 text-sm cursor-pointer",
					"hover:border-[rgba(0,176,124,0.3)] hover:shadow-[0_0_12px_rgba(0,176,124,0.08)] transition-all duration-200",
					isOpen && "border-[rgba(0,176,124,0.4)] shadow-[0_0_15px_rgba(0,176,124,0.12)]",
				)}
			>
				<span
					className={
						selectedOption
							? "text-(--text-primary)"
							: "text-(--text-secondary)"
					}
				>
					{selectedOption?.label || placeholder}
				</span>
				<motion.div
					animate={{ rotate: isOpen ? 180 : 0 }}
					transition={{ duration: 0.2 }}
				>
					<ChevronDown size={16} className="text-(--text-secondary)" />
				</motion.div>
			</button>

			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0, y: -8, scale: 0.96 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -8, scale: 0.96 }}
						transition={{ duration: 0.15, ease: "easeOut" }}
						className="absolute z-50 mt-1 w-full rounded-lg border border-[rgba(0,176,124,0.15)] bg-(--bg-secondary) py-1 shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_15px_rgba(0,176,124,0.06)] overflow-hidden"
					>
						{options.map((option) => (
							<button
								type="button"
								key={option.value}
								onClick={() => {
									onChange(option.value);
									setIsOpen(false);
								}}
								className={cn(
									"w-full px-3 py-2 text-left text-sm transition-all duration-150 cursor-pointer",
									"hover:bg-(--bg-tertiary)",
									option.value === value
										? "text-(--green) bg-(--bg-tertiary)"
										: "text-(--text-primary)",
								)}
							>
								{option.label}
							</button>
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
