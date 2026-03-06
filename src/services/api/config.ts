export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
export const API_TIMEOUT_MS = 15000;

const WS_PATH = "/public/ws";

function getWebSocketBaseUrl(): string {
	const base = API_BASE_URL;
	if (base.startsWith("http://")) {
		return base.replace("http://", "ws://") + WS_PATH;
	}
	if (base.startsWith("https://")) {
		return base.replace("https://", "wss://") + WS_PATH;
	}
	const protocol = typeof window !== "undefined" && window.location.protocol === "https:" ? "wss:" : "ws:";
	const host = typeof window !== "undefined" ? window.location.host : "localhost";
	return `${protocol}//${host}${base}${WS_PATH}`;
}

/** Build WebSocket URL with wallet query param, e.g. ws://herald.var-meta.com/api/public/ws?wallet=0x... */
export function getHeraldWebSocketUrl(wallet: string): string {
	const base = getWebSocketBaseUrl();
	const url = new URL(base);
	url.searchParams.set("wallet", wallet);
	return url.toString();
}
