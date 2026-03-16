export interface TickerToken {
	symbol: string;
	price: number;
	change24h: number;
	image: string;
}

interface CoinGeckoMarket {
	symbol: string;
	current_price: number;
	price_change_percentage_24h: number | null;
	image: string;
}

export async function fetchTickerTokens(): Promise<TickerToken[]> {
	const res = await fetch(
		"https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=hedera-ecosystem&order=market_cap_desc&per_page=20&page=1&sparkline=false",
	);
	if (!res.ok) throw new Error("Failed to fetch ticker data");
	const data: CoinGeckoMarket[] = await res.json();

	return data.map((coin) => ({
		symbol: coin.symbol.toUpperCase(),
		price: coin.current_price,
		change24h: coin.price_change_percentage_24h ?? 0,
		image: coin.image,
	}));
}
