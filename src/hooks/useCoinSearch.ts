import { useMemo } from 'react';
import type { CoinMarket } from '../api/types';

export function useCoinSearch(coins: CoinMarket[], query: string): CoinMarket[] {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return coins;
    return coins.filter(
      (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q),
    );
  }, [coins, query]);
}
