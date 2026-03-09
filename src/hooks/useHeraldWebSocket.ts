import { useWallet } from "@/hooks/useWallet";
import { getHeraldWebSocketUrl } from "@/services/api/config";
import type { HeraldWsMessage, PositionUpdatePayload } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import useWebSocket from "react-use-websocket";
import { toast } from "sonner";

function processMessage(
	data: string,
	invalidatePositions: () => void,
	invalidatePrice: () => void,
) {
	try {
		const msg = JSON.parse(data) as HeraldWsMessage;
		console.log("msg", msg);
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
		}
	} catch {
		// ignore parse errors
	}
}

export function useHeraldWebSocket() {
	const { address } = useWallet();
	const queryClient = useQueryClient();

	const invalidatePositions = useCallback(() => {
		console.log("invalidating positions query");
		void queryClient.invalidateQueries({ queryKey: ["getPositions"] });
	}, [queryClient]);

	const invalidatePrice = useCallback(() => {
		void queryClient.invalidateQueries({ queryKey: ["getPrice"] });
	}, [queryClient]);

	const socketUrl = address ? getHeraldWebSocketUrl(address) : null;

	const handleMessage = useCallback(
		(event: MessageEvent) => {
			processMessage(event.data, invalidatePositions, invalidatePrice);
		},
		[invalidatePositions, invalidatePrice],
	);

	useWebSocket(socketUrl, {
		onMessage: handleMessage,
		shouldReconnect: () => true,
		reconnectInterval: 3000,
	});
}
