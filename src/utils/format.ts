export function formatDate(timestamp: number | Date): string {
	const date = typeof timestamp === "number" ? new Date(timestamp) : timestamp;
	return date.toLocaleString("en-US", {
		month: "2-digit",
		day: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: true,
	});
}

export function formatAddress(address: string): string {
	if (address.length < 10) return address;
	return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatPrice(price: number, decimals = 6): string {
	const num = Number(price);
	const value = Number.isNaN(num) ? 0 : num;
	if (value > 0 && value < 1 / 10 ** decimals) return `<${(1 / 10 ** decimals).toFixed(decimals)}`;
	return `${value.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: decimals,
	})}`;
}

export function formatPercent(pct: number): string {
	const num = Number(pct);
	const value = Number.isNaN(num) ? 0 : num;
	const sign = value >= 0 ? "+" : "";
	return `${sign}${value.toFixed(2)}%`;
}

export function formatUsd(amount: number, decimals = 6): string {
	const num = Number(amount);
	const value = Number.isNaN(num) ? 0 : num;
	if (value > 0 && value < 1 / 10 ** decimals) return `<${(1 / 10 ** decimals).toFixed(decimals)} USDC`;
	return `${value.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: decimals,
	})} USDC`;
}

export function formatTokenAmount(
	amount: number,
	symbol: string,
	decimals = 6,
): string {
	if (amount > 0 && amount < 1 / 10 ** decimals) return `<${(1 / 10 ** decimals).toFixed(decimals)} ${symbol}`;
	return `${amount.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: decimals,
	})} ${symbol}`;
}

export function getHederaExplorerTxUrl(txHash: string): string {
	const base =
		import.meta.env.VITE_HEDERA_NETWORK === "mainnet"
			? "https://hashscan.io/mainnet"
			: "https://hashscan.io/testnet";
	return `${base}/transaction/${txHash}`;
}

export function prettyNumber(
	num: number | string | bigint,
	minimumFractionDigits = 0,
	maximumFractionDigits = 3,
): string {
	return Number(num || 0).toLocaleString("en-US", {
		minimumFractionDigits,
		maximumFractionDigits,
	});
}
