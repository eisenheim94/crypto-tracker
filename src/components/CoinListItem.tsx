import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { CoinMarket } from '../api/types';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { formatUsd } from '../utils/format';
import { PriceChange } from './PriceChange';

interface CoinListItemProps {
  coin: CoinMarket;
  isFavorite: boolean;
  onPress: () => void;
}

export function CoinListItem({ coin, isFavorite, onPress }: CoinListItemProps) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image source={{ uri: coin.image }} style={styles.icon} contentFit="contain" transition={150} />
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {coin.name}
          </Text>
          {isFavorite && <Text style={styles.star}>★</Text>}
        </View>
        <Text style={styles.symbol}>{coin.symbol.toUpperCase()}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.price}>{formatUsd(coin.current_price)}</Text>
        <PriceChange value={coin.price_change_percentage_24h} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
  icon: { width: 36, height: 36, marginRight: spacing.md },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: '600', color: colors.text, flexShrink: 1 },
  star: { marginLeft: spacing.xs, color: colors.accent, fontSize: 14 },
  symbol: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  right: { alignItems: 'flex-end' },
  price: { fontSize: 15, fontWeight: '600', color: colors.text, marginBottom: 2 },
});
