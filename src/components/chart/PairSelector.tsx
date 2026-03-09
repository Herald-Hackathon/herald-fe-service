import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TRADING_PAIRS } from "@/constants";
import { useTradingStore } from "@/stores/tradingStore";
import { cn } from "@/utils/cn";

export default function PairSelector() {
	const { selectedPair, setSelectedPair } = useTradingStore();
	const [isOpen, setIsOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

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
		<div ref={ref} className="relative">
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				className={cn(
					"flex items-center gap-2 sm:w-auto w-full justify-between px-3 py-2 rounded-lg bg-(--bg-tertiary) text-(--text-primary) text-sm font-medium cursor-pointer",
					"hover:bg-[#2a2a2a] hover:shadow-[0_0_12px_rgba(0,176,124,0.08)] transition-all duration-200",
				)}
			>
				<div className="flex items-center gap-2">
					<div className="flex items-center -space-x-1">
						<img
							src={selectedPair.baseToken.logoUrl}
							alt={selectedPair.baseToken.symbol}
							className="w-6 h-6 rounded-full z-0 ring-2 ring-(--bg-tertiary)"
						/>
						<img
							src={selectedPair.quoteToken.logoUrl}
							alt={selectedPair.quoteToken.symbol}
							className="w-6 h-6 rounded-full ring-2 ring-(--bg-tertiary)"
						/>
					</div>
					<span className="font-semibold">{selectedPair.id}</span>
				</div>
				<motion.div
					animate={{ rotate: isOpen ? 180 : 0 }}
					transition={{ duration: 0.2 }}
				>
					<ChevronDown size={14} />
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
						{TRADING_PAIRS.map((pair) => {
							const isDisabled = pair.isComingSoon;
							const isActive = pair.id === selectedPair.id && !isDisabled;

							return (
								<button
									type="button"
									key={pair.id}
									onClick={() => {
										if (!isDisabled) {
											setSelectedPair(pair);
											setIsOpen(false);
										}
									}}
									disabled={isDisabled}
									className={cn(
										"w-full px-2 py-3 text-left text-sm transition-all text-(--text-primary) flex items-center gap-3",
										!isDisabled &&
											"cursor-pointer hover:bg-(--bg-tertiary)",
										isDisabled && "opacity-50 cursor-not-allowed",
										isActive && "bg-(--bg-tertiary)",
									)}
								>
									<div className="flex items-center -space-x-1 shrink-0">
										<img
											src={pair.baseToken.logoUrl}
											alt={pair.baseToken.symbol}
											className="size-6 rounded-full z-0 ring-2 ring-(--bg-secondary)"
										/>
										<img
											src={pair.quoteToken.logoUrl}
											alt={pair.quoteToken.symbol}
											className="size-6 rounded-full ring-2 ring-(--bg-secondary)"
										/>
									</div>
									<div className="flex-1 min-w-0">
										<div
											className={cn(
												"font-medium",
												isDisabled
													? "text-(--text-secondary)"
													: "text-(--text-primary)",
												isActive && "text-(--green)",
											)}
										>
											{pair.id}
										</div>
										{isDisabled && (
											<div className="text-xs italic text-(--text-secondary)">
												Coming Soon
											</div>
										)}
									</div>
								</button>
							);
						})}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
