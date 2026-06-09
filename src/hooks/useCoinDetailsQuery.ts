import { useQuery } from '@tanstack/react-query';
import { getCoinDetails } from '../api/coins';

export function useCoinDetailsQuery(id: string) {
  return useQuery({
    queryKey: ['coins', 'details', id],
    queryFn: () => getCoinDetails(id),
  });
}
