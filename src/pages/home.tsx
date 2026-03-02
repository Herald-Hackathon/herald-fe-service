import ChartContainer from "@/components/chart/ChartContainer";
import PositionsContainer from "@/components/positions/PositionsContainer";
import TradePanel from "@/components/trade/TradePanel";

export default function HomePage() {
	return (
		<div className="flex h-[calc(100vh-48px)] p-1 gap-1">
			<div className="flex flex-col flex-1 gap-1 min-w-0">
				<div className="flex-2 min-h-0">
					<ChartContainer />
				</div>
				<div className="flex-1 min-h-0">
					<PositionsContainer />
				</div>
			</div>
			<div className="w-90 shrink-0">
				<TradePanel />
			</div>
		</div>
	);
}
