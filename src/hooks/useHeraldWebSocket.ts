import { useWallet } from "@/hooks/useWallet";
import { getHeraldWebSocketUrl } from "@/services/api/config";
import { useEstimatedProfitStore } from "@/stores/estimatedProfitStore";
import { usePriceStore } from "@/stores/priceStore";
import type {
	EstimatedProfitPayload,
	HeraldWsMessage,
	PriceData,
	PoolConversionRatesPayload,
	PositionUpdatePayload,
	SaucerswapPricePayload,
} from "@/types";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import useWebSocket from "react-use-websocket";
import { toast } from "sonner";

function processMessage(
	data: string,
	invalidatePositions: () => void,
	invalidatePrice: () => void,
	updateWsPrice: (payload: SaucerswapPricePayload) => void,
	setEstimatedProfits: (items: EstimatedProfitPayload) => void,
	updateConversionRates: (payload: PoolConversionRatesPayload) => void,
) {
	try {
		const msg = JSON.parse(data) as HeraldWsMessage;
		if (msg.event === "position_update") {
			const payload = msg.data as PositionUpdatePayload | undefined;
			if (payload) {
				invalidatePositions();
				if (payload.type === "liquidated") {
					toast.error("Position liquidated", {
						description: `Position #${payload.position_id} has been liquidated`,
					});
				}
			}
		} else if (msg.event === "price_update") {
			invalidatePrice();
		} else if (msg.event === "saucerswap_price") {
			const payload = msg.data as SaucerswapPricePayload | undefined;
			if (payload) {
				updateWsPrice(payload);
			}
		} else if (msg.event === "estimated_profit") {
			const payload = msg.data as EstimatedProfitPayload | undefined;
			if (Array.isArray(payload) && payload.length > 0) {
				setEstimatedProfits(payload);
			}
		} else if (msg.event === "pool_conversion_rates_update") {
			const payload = msg.data as
				| PoolConversionRatesPayload
				| undefined;
			if (payload?.data?.length) {
				updateConversionRates(payload);
			}
		}
	} catch {
		// ignore parse errors
	}
}

/** Update React Query priceData cache with latest WS price (only if API data exists). */
function updatePriceCache(
	queryClient: QueryClient,
	payload: SaucerswapPricePayload,
) {
	queryClient.setQueriesData<PriceData>({ queryKey: ["priceData"] }, (old) => {
		if (!old) return old;
		const oldestOpen = old.price / (1 + old.change24h / 100);
		const newChange =
			oldestOpen > 0
				? ((payload.price_usd - oldestOpen) / oldestOpen) * 100
				: 0;
		return {
			...old,
			price: payload.price_usd,
			change24h: newChange,
			timestamp: Date.now(),
		};
	});
}

export function useHeraldWebSocket() {
	const { address } = useWallet();
	const queryClient = useQueryClient();

	const invalidatePositions = useCallback(() => {
		void queryClient.invalidateQueries({ queryKey: ["getPositions"] });
	}, [queryClient]);

	const invalidatePrice = useCallback(() => {
		void queryClient.invalidateQueries({ queryKey: ["getPrice"] });
	}, [queryClient]);

	const setWsPrice = usePriceStore((s) => s.setWsPrice);

	const updateWsPrice = useCallback(
		(payload: SaucerswapPricePayload) => {
			setWsPrice(payload.asset, payload.price_usd);
			updatePriceCache(queryClient, payload);
		},
		[queryClient, setWsPrice],
	);

	const setEstimatedProfits = useEstimatedProfitStore(
		(s) => s.setEstimatedProfits,
	);

	const updateConversionRates = useCallback(
		(payload: PoolConversionRatesPayload) => {
			const candles = payload.data;
			if (candles.length === 0) return;

			const latest = candles[candles.length - 1];
			const oldest = candles[0];

			const price = latest.close;
			const high24h = Math.max(
				...candles.map((c) => Math.max(c.high, c.low)),
			);
			const low24h = Math.min(
				...candles.map((c) => Math.min(c.high, c.low)),
			);
			const volume24h = candles.reduce(
				(sum, c) => sum + Number(c.volumeUsd),
				0,
			);
			const change24h =
				oldest.open > 0
					? ((price - oldest.open) / oldest.open) * 100
					: 0;

			queryClient.setQueriesData<PriceData>(
				{ queryKey: ["priceData"] },
				(old) => {
					if (!old) return old;
					return {
						...old,
						price,
						change24h,
						high24h,
						low24h,
						volume24h,
						timestamp: Date.now(),
					};
				},
			);
		},
		[queryClient],
	);

	const socketUrl = address
		? getHeraldWebSocketUrl(address)
		: getHeraldWebSocketUrl("");

	const handleMessage = useCallback(
		(event: MessageEvent) => {
			processMessage(
				event.data,
				invalidatePositions,
				invalidatePrice,
				updateWsPrice,
				setEstimatedProfits,
				updateConversionRates,
			);
		},
		[invalidatePositions, invalidatePrice, updateWsPrice, setEstimatedProfits, updateConversionRates],
	);

	useWebSocket(socketUrl, {
		onMessage: handleMessage,
		shouldReconnect: () => true,
		reconnectInterval: 3000,
	});
}
