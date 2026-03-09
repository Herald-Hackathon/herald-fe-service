import { useTickerData } from "@/hooks/useTickerData";
import type { TickerToken } from "@/services/api/endpoints/ticker";
import { cn } from "@/utils/cn";
import { formatPrice } from "@/utils/format";
import { Link } from "react-router";

function TickerItem({ symbol, price, change24h, image }: TickerToken) {
	const isPositive = change24h >= 0;
	return (
		<span className="inline-flex items-center gap-1.5 px-3 text-xs whitespace-nowrap">
			<img src={image} alt={symbol} className="size-4 rounded-full" />
			<span className="font-medium text-(--text-primary)">{symbol}</span>
			<span
				className={cn(
					"font-medium",
					isPositive ? "text-(--green)" : "text-(--red)",
				)}
			>
				{isPositive ? "+" : ""}
				{change24h.toFixed(2)}%
			</span>
			<span className="text-(--text-secondary)">${formatPrice(price)}</span>
		</span>
	);
}

export default function Footer() {
	const { data: tokens } = useTickerData();

	return (
		<footer className="border-t border-(--border) bg-(--bg-secondary)">
			<div className="mx-auto px-4 flex items-center h-15 md:h-13.75 gap-4">
				{/* Left */}
				<div className="shrink-0 text-(--text-secondary) font-medium text-sm hidden md:block">
					© {new Date().getFullYear()} Herald. All rights reserved.
				</div>

				{/* Center — scrolling ticker */}
				{tokens && tokens.length > 0 && (
					<div className="flex-1 min-w-0 overflow-hidden relative">
						<div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-linear-to-r from-(--bg-secondary) to-transparent z-10" />
						<div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-linear-to-l from-(--bg-secondary) to-transparent z-10" />
						<div className="flex animate-marquee">
							{[...tokens, ...tokens].map((item, i) => (
								<TickerItem
									key={`${item.symbol}-${i}`}
									{...item}
								/>
							))}
						</div>
					</div>
				)}

				{/* Right */}
				<div className="shrink-0 flex gap-4 text-sm">
					<Link
						to="/privacy"
						className="text-(--text-secondary) font-medium hover:text-(--text-primary) transition-colors"
					>
						Privacy Policy
					</Link>
					<Link
						to="/terms"
						className="text-(--text-secondary) font-medium hover:text-(--text-primary) transition-colors"
					>
						Terms of Service
					</Link>
				</div>
			</div>
		</footer>
	);
}
