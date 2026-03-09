import { usePriceData } from "@/hooks/usePriceData";
import { useTradingStore } from "@/stores/tradingStore";
import { cn } from "@/utils/cn";
import { formatPrice } from "@/utils/format";

export default function PriceInfoBar() {
	const { selectedPair } = useTradingStore();
	const { data: priceData, isLoading } = usePriceData();

	if (isLoading || !priceData) {
		return (
			<div className="flex items-center gap-6 text-sm text-(--text-secondary)">
				<div className="shimmer h-5 w-24 rounded-md" />
			</div>
		);
	}

	const isNegative = priceData.change24h < 0;

	return (
		<div className="flex items-center flex-wrap gap-6 text-sm">
			<div>
				<span
					className={cn(
						"text-lg font-bold",
						isNegative ? "text-(--red) text-glow-red" : "text-(--green) text-glow-green",
					)}
				>
					{formatPrice(priceData.price, 5)}
				</span>
				<span
					className={cn(
						"ml-2 text-xs font-semibold px-1.5 py-0.5 rounded-md",
						isNegative
							? "text-(--red) bg-(--red-dim)"
							: "text-(--green) bg-(--green-dim)",
					)}
				>
					{isNegative ? "" : "+"}
					{priceData.change24h.toFixed(2)}%
				</span>
			</div>

			<div className="flex items-center gap-4 text-(--text-secondary)">
				<div>
					<span className="text-xs uppercase tracking-wider">24h High</span>
					<p className="text-(--text-primary) font-medium">
						{formatPrice(priceData.high24h, 4)}
					</p>
				</div>
				<div>
					<span className="text-xs uppercase tracking-wider">24h Low</span>
					<p className="text-(--text-primary) font-medium">
						{formatPrice(priceData.low24h, 5)}
					</p>
				</div>
				<div>
					<span className="text-xs uppercase tracking-wider">
						24h Vol ({selectedPair.quoteToken.symbol})
					</span>
					<p className="text-(--text-primary) font-medium">
						{priceData.volume24h.toLocaleString()}
					</p>
				</div>
			</div>
		</div>
	);
}
