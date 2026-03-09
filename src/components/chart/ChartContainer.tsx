import { TRADINGVIEW_SYMBOLS } from "@/constants/pairs";
import { useTradingStore } from "@/stores/tradingStore";
import PairSelector from "./PairSelector";
import PriceInfoBar from "./PriceInfoBar";
import TradingViewChart from "./TradingViewChart";

export default function ChartContainer() {
	const selectedPair = useTradingStore((s) => s.selectedPair);
	const tvSymbol = TRADINGVIEW_SYMBOLS[selectedPair.id] ?? "BINANCE:HBARUSDC";

	return (
		<div className="flex flex-col h-full bg-(--bg-secondary) rounded-lg overflow-hidden border border-[rgba(0,176,124,0.1)] shadow-[0_0_15px_rgba(0,176,124,0.04)]">
			<div className="flex sm:flex-row flex-col sm:items-center gap-4 px-3 py-2 border-b border-(--border)">
				<PairSelector />
				<PriceInfoBar />
			</div>

			<div className="flex-1 min-h-0">
				<TradingViewChart symbol={tvSymbol} />
			</div>
		</div>
	);
}
