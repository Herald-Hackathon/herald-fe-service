import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
					"hover:bg-(--bg-primary) transition-colors",
				)}
			>
				<div className="flex items-center gap-2">
					<div className="flex items-center -space-x-1">
						<img
							src={selectedPair.baseToken.logoUrl}
							alt={selectedPair.baseToken.symbol}
							className="w-6 h-6 rounded-full z-0"
						/>
						<img
							src={selectedPair.quoteToken.logoUrl}
							alt={selectedPair.quoteToken.symbol}
							className="w-6 h-6 rounded-full"
						/>
					</div>
					<span>{selectedPair.id}</span>
				</div>
				<ChevronDown
					size={14}
					className={cn("transition-transform", isOpen && "rotate-180")}
				/>
			</button>

			{isOpen && (
				<div className="absolute z-50 mt-1 w-full rounded-lg border border-(--border) bg-(--bg-secondary) py-1 shadow-lg">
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
									"w-full px-2 py-3 text-left text-sm transition-colors text-(--text-primary) flex items-center gap-3",
									!isDisabled && "cursor-pointer hover:bg-(--bg-tertiary)",
									isDisabled && "opacity-70 cursor-not-allowed",
								)}
							>
								<div className="flex items-center -space-x-1 shrink-0">
									<img
										src={pair.baseToken.logoUrl}
										alt={pair.baseToken.symbol}
										className="size-6 rounded-full z-0"
									/>
									<img
										src={pair.quoteToken.logoUrl}
										alt={pair.quoteToken.symbol}
										className="size-6 rounded-full"
									/>
								</div>
								<div className="flex-1 min-w-0">
									<div
										className={cn(
											"font-medium",
											isDisabled
												? "text-(--text-secondary)"
												: "text-(--text-primary)",
											isActive && "text-(--accent)",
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
				</div>
			)}
		</div>
	);
}
