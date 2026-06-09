import { useMemo } from 'react';
import type { CoinMarket } from '../api/types';

export function useFavoritesFirst(coins: CoinMarket[], favoriteIds: string[]): CoinMarket[] {
  return useMemo(() => {
    const favoriteSet = new Set(favoriteIds);
    const favorites = coins.filter((c) => favoriteSet.has(c.id));
    const rest = coins.filter((c) => !favoriteSet.has(c.id));
    return [...favorites, ...rest];
  }, [coins, favoriteIds]);
}
