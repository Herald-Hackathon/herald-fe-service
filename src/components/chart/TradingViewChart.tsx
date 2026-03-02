import { useEffect, useRef } from "react";

interface TradingViewChartProps {
	symbol: string;
}

export default function TradingViewChart({ symbol }: TradingViewChartProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		container.innerHTML = "";

		const widgetContainer = document.createElement("div");
		widgetContainer.className = "tradingview-widget-container";
		widgetContainer.style.width = "100%";
		widgetContainer.style.height = "100%";

		const script = document.createElement("script");
		script.src =
			"https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
		script.type = "text/javascript";
		script.async = true;
		script.innerHTML = JSON.stringify({
			symbol,
			interval: "5",
			timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
			theme: "dark",
			style: "1",
			locale: "en",
			backgroundColor: "rgba(15, 15, 15, 1)",
			gridColor: "rgba(42, 42, 62, 0.5)",
			allow_symbol_change: false,
			hide_top_toolbar: false,
			hide_legend: true,
			save_image: false,
			calendar: false,
			support_host: "https://www.tradingview.com",
			autosize: true,
			hide_side_toolbar: false,
		});

		widgetContainer.appendChild(script);
		container.appendChild(widgetContainer);

		return () => {
			if (container) {
				container.innerHTML = "";
			}
		};
	}, [symbol]);

	return <div ref={containerRef} style={{ width: "100%", height: "100%" }} />;
}
