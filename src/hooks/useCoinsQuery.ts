import { useQuery } from '@tanstack/react-query';
import { getMarkets } from '../api/coins';

export function useCoinsQuery() {
  return useQuery({
    queryKey: ['coins', 'markets'],
    queryFn: getMarkets,
  });
}
