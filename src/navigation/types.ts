import type { CoinMarket } from '../api/types';

export type RootStackParamList = {
  CoinList: undefined;
  CoinDetails: { coin: CoinMarket };
};
