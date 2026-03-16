import ChartContainer from "@/components/chart/ChartContainer";
import DragHandle from "@/components/layout/DragHandle";
import PositionsContainer from "@/components/positions/PositionsContainer";
import TradePanel from "@/components/trade/TradePanel";
import { useCallback, useEffect, useState } from "react";
import {
	Responsive,
	useContainerWidth,
	type ResponsiveLayouts,
} from "react-grid-layout";

const LAYOUT_STORAGE_KEY = "herald-dashboard-layout";
export const RESET_LAYOUT_EVENT = "herald-reset-dashboard-layout";

const defaultLayouts: ResponsiveLayouts = {
	xl: [
		{ i: "chart", x: 0, y: 0, w: 10, h: 8.75, minW: 5, minH: 8 },
		{ i: "positions", x: 0, y: 8.75, w: 10, h: 3.25, minW: 5, minH: 3 },
		{ i: "trade", x: 10, y: 0, w: 4, h: 12, minW: 3, minH: 8 },
	],
	lg: [
		{
			i: "chart",
			x: 0,
			y: 0,
			w: 8,
			h: 8.75,
			minW: 4,
			minH: 8,
		},
		{ i: "positions", x: 0, y: 8.75, w: 8, h: 3.25, minW: 4, minH: 3 },
		{ i: "trade", x: 8, y: 0, w: 4, h: 12, minW: 3, minH: 8 },
	],
	md: [
		{ i: "chart", x: 0, y: 0, w: 10, h: 6 },
		{ i: "positions", x: 0, y: 14, w: 10, h: 4 },
		{ i: "trade", x: 0, y: 6, w: 10, h: 8 },
	],
	sm: [
		{ i: "chart", x: 0, y: 0, w: 6, h: 6 },
		{ i: "positions", x: 0, y: 14, w: 6, h: 4 },
		{ i: "trade", x: 0, y: 6, w: 6, h: 8 },
	],
};

function loadLayoutsFromStorage(): ResponsiveLayouts {
	try {
		const stored = localStorage.getItem(LAYOUT_STORAGE_KEY);
		if (stored) {
			const parsed = JSON.parse(stored) as ResponsiveLayouts;
			if (parsed && typeof parsed === "object") return parsed;
		}
	} catch {
		// ignore invalid or missing data
	}
	return defaultLayouts;
}

function saveLayoutsToStorage(layouts: ResponsiveLayouts) {
	try {
		localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(layouts));
	} catch {
		// ignore quota or other storage errors
	}
}

export default function HomePage() {
	const { width, containerRef, mounted } = useContainerWidth();
	const [layouts, setLayouts] = useState<ResponsiveLayouts>(() =>
		loadLayoutsFromStorage(),
	);

	useEffect(() => {
		const handleResetLayout = () => {
			setLayouts(defaultLayouts);
			saveLayoutsToStorage(defaultLayouts);
		};
		window.addEventListener(RESET_LAYOUT_EVENT, handleResetLayout);
		return () =>
			window.removeEventListener(RESET_LAYOUT_EVENT, handleResetLayout);
	}, []);

	const handleLayoutChange = useCallback(
		(_currentLayout: unknown, allLayouts: ResponsiveLayouts) => {
			setLayouts(allLayouts);
			saveLayoutsToStorage(allLayouts);
		},
		[],
	);

	const calculateRowHeight = useCallback(() => {
		if (width <= 768) return 80;

		const headerHeight = 55;
		const footerHeight = 56;
		const containerPadding = 20;
		const gridGap = 4;
		const totalRows = 12;

		const availableHeight =
			window.innerHeight - headerHeight - footerHeight - containerPadding;
		const totalGapHeight = gridGap * (totalRows - 1);
		const calculatedHeight = (availableHeight - totalGapHeight) / totalRows;

		return Math.max(50, calculatedHeight);
	}, [width]);

	const rowHeight = calculateRowHeight();

	return (
		<div ref={containerRef}>
			{/* <div className="flex flex-col flex-1 gap-1 min-w-0">
				<div className="flex-2 min-h-0">
					<ChartContainer />
				</div>
				<div className="flex-1 min-h-0">
					<PositionsContainer />
				</div>
			</div>
			<div className="w-90 shrink-0">
				<TradePanel />
			</div> */}

			{mounted && (
				<Responsive
					layouts={layouts}
					onLayoutChange={handleLayoutChange}
					breakpoints={{
						xl: 1280,
						lg: 1024,
						md: 768,
						sm: 640,
						xs: 480,
						xxs: 0,
					}}
					cols={{ xl: 14, lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
					margin={[5,5]}
					width={width}
					rowHeight={rowHeight}
					dragConfig={{
						enabled: true,
						handle: ".drag-handle",
					}}
					resizeConfig={{
						enabled: true,
						handles: ["se", "ne", "nw", "sw"],
					}}
				>
					<div key="chart" className="group relative overflow-hidden">
						<DragHandle />
						<ChartContainer />
					</div>
					<div key="positions" className="group relative overflow-hidden">
						<DragHandle />
						<PositionsContainer />
					</div>
					<div key="trade" className="group relative overflow-hidden">
						<DragHandle />
						<TradePanel />
					</div>
				</Responsive>
			)}
		</div>
	);
}
