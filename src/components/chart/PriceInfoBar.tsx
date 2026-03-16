import { usePriceData } from "@/hooks/usePriceData";
import { useGetTokenPrice } from "@/services/api/endpoints/pairs";
import { usePriceStore } from "@/stores/priceStore";
import { useTradingStore } from "@/stores/tradingStore";
import { cn } from "@/utils/cn";
import { formatPrice } from "@/utils/format";
import { Info } from "lucide-react";

function PriceBlock({
	label,
	price,
	change,
	tooltip,
}: {
	label: string;
	price: string;
	change?: { value: number; formatted: string };
	tooltip?: string;
}) {
	return (
		<div className="flex flex-col gap-0.5 px-4 border-l border-(--border)">
			<span className="text-[10px]  tracking-wider text-(--text-secondary) flex items-center gap-1">
				<span className="uppercase">{label}</span>

				<span className="relative group/tip">
					<Info className="size-3 opacity-50 cursor-help" />
					{tooltip && (
						<span className="absolute in top-full left-1/2 -translate-x-1/2 mt-1.5 w-52 px-2 py-1 text-[10px] leading-relaxed rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
							{tooltip}
						</span>
					)}
				</span>
			</span>
			<div className="flex items-center gap-1.5">
				<span className="text-sm font-semibold text-(--text-primary)">
					{price}
				</span>
				{change && (
					<span
						className={cn(
							"text-xs font-medium",
							change.value >= 0 ? "text-(--green)" : "text-(--red)",
						)}
					>
						{change.formatted}
					</span>
				)}
			</div>
		</div>
	);
}

function StatBlock({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex flex-col gap-0.5 px-3">
			<span className="text-[10px] uppercase tracking-wider text-(--text-secondary)">
				{label}
			</span>
			<span className="text-sm font-medium text-(--text-primary)">{value}</span>
		</div>
	);
}

export default function PriceInfoBar() {
	const { selectedPair } = useTradingStore();
	const { data: priceData } = usePriceData();
	const { data: oracleData } = useGetTokenPrice(selectedPair.baseToken.symbol);
	const wsPrice = usePriceStore(
		(s) => s.wsPrice[selectedPair.baseToken.symbol],
	);

	const oraclePrice = oracleData ? parseFloat(oracleData.price) : null;

	// SaucerSwap price: prefer WS real-time price, fallback to API candle data
	const saucerPrice = wsPrice ?? priceData?.price;
	// change24h only available from API candle data (needs 24h history)
	const hasApiData = priceData != null && priceData.volume24h > 0;
	const change24h = hasApiData ? priceData.change24h : undefined;

	return (
		<div className="flex items-center flex-1 min-w-0">
			{/* SaucerSwap Price */}
			<PriceBlock
				label="SaucerSwap Price"
				tooltip="Price provided by SaucerSwap DEX pool HBAR/USDC on Hedera, used for trade execution."
				price={saucerPrice != null ? formatPrice(saucerPrice, 5) : "--"}
				change={
					change24h != null
						? {
								value: change24h,
								formatted: `${change24h >= 0 ? "+" : ""}${change24h.toFixed(2)}%`,
							}
						: undefined
				}
			/>

			{/* Oracle Price */}
			<PriceBlock
				label="Bonzo's Oracle Price"
				tooltip="Oracle price provided by Bonzo Finance, used for liquidation and risk calculations."
				price={oraclePrice != null ? formatPrice(oraclePrice, 5) : "--"}
			/>

			{/* Spacer */}
			<div className="flex-1" />

			{/* 24h Stats */}
			<div className="flex items-center gap-1 text-(--text-secondary)">
				<StatBlock
					label="24h High"
					value={hasApiData ? formatPrice(priceData.high24h, 5) : "--"}
				/>
				<StatBlock
					label="24h Low"
					value={hasApiData ? formatPrice(priceData.low24h, 5) : "--"}
				/>
				<StatBlock
					label="24h Vol"
					value={hasApiData ? priceData.volume24h.toLocaleString() : "--"}
				/>
			</div>
		</div>
	);
}
