export interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number | null;
  market_cap: number;
  high_24h: number | null;
  low_24h: number | null;
}

export interface CoinDetails {
  id: string;
  symbol: string;
  name: string;
  image: { thumb: string; small: string; large: string };
  description: { en: string };
  market_data: {
    current_price: { usd: number };
    market_cap: { usd: number };
    high_24h: { usd: number | null };
    low_24h: { usd: number | null };
    price_change_percentage_24h: number | null;
  };
}
