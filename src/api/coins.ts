import { apiGet } from './client';
import type { CoinMarket, CoinDetails } from './types';

export function getMarkets(): Promise<CoinMarket[]> {
  return apiGet<CoinMarket[]>(
    '/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1',
  );
}

export function getCoinDetails(id: string): Promise<CoinDetails> {
  return apiGet<CoinDetails>(
    `/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`,
  );
}
