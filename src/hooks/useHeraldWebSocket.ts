import { useWallet } from "@/hooks/useWallet";
import { getHeraldWebSocketUrl } from "@/services/api/config";
import { useEstimatedProfitStore } from "@/stores/estimatedProfitStore";
import type {
	EstimatedProfitPayload,
	HeraldWsMessage,
	PriceData,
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
		}
	} catch {
		// ignore parse errors
	}
}

function updatePriceCache(
	queryClient: QueryClient,
	payload: SaucerswapPricePayload,
) {
	queryClient.setQueriesData<PriceData>(
		{ queryKey: ["priceData"] },
		(old) => {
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
		},
	);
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

	const updateWsPrice = useCallback(
		(payload: SaucerswapPricePayload) => {
			updatePriceCache(queryClient, payload);
		},
		[queryClient],
	);

	const setEstimatedProfits = useEstimatedProfitStore(
		(s) => s.setEstimatedProfits,
	);

	const socketUrl = address ? getHeraldWebSocketUrl(address) : null;

	const handleMessage = useCallback(
		(event: MessageEvent) => {
			processMessage(
				event.data,
				invalidatePositions,
				invalidatePrice,
				updateWsPrice,
				setEstimatedProfits,
			);
		},
		[invalidatePositions, invalidatePrice, updateWsPrice, setEstimatedProfits],
	);

	useWebSocket(socketUrl, {
		onMessage: handleMessage,
		shouldReconnect: () => true,
		reconnectInterval: 3000,
	});
}
