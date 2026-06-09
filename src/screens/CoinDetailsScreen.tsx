import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useCoinDetailsQuery } from '../hooks/useCoinDetailsQuery';
import { useFavorites } from '../hooks/useFavorites';
import { PriceChange } from '../components/PriceChange';
import { formatUsd, formatCompactUsd } from '../utils/format';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'CoinDetails'>;

interface StatRowProps {
  label: string;
  value: string;
}

function StatRow({ label, value }: StatRowProps) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

export function CoinDetailsScreen({ route }: Props) {
  const { coin } = route.params;
  const { data, isLoading, isError, refetch } = useCoinDetailsQuery(coin.id);
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(coin.id);

  const marketCap = data?.market_data.market_cap.usd ?? coin.market_cap;
  const high24h = data?.market_data.high_24h.usd ?? coin.high_24h;
  const low24h = data?.market_data.low_24h.usd ?? coin.low_24h;
  const change24h = data?.market_data.price_change_percentage_24h ?? coin.price_change_percentage_24h;
  const description = data?.description.en?.replace(/<[^>]+>/g, '').trim();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: coin.image }} style={styles.icon} contentFit="contain" transition={150} />
        <View style={styles.headerText}>
          <Text style={styles.name}>{coin.name}</Text>
          <Text style={styles.symbol}>{coin.symbol.toUpperCase()}</Text>
        </View>
        <Pressable
          onPress={() => toggle(coin.id)}
          style={[styles.favButton, favorite && styles.favButtonActive]}
          accessibilityRole="button"
          accessibilityLabel={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Text style={[styles.favText, favorite && styles.favTextActive]}>
            {favorite ? '★ Favorited' : '☆ Favorite'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.priceRow}>
        <Text style={styles.price}>{formatUsd(coin.current_price)}</Text>
        <PriceChange value={change24h} />
      </View>

      <View style={styles.statsCard}>
        <StatRow label="Market Cap" value={formatCompactUsd(marketCap)} />
        <StatRow label="High 24h" value={high24h != null ? formatUsd(high24h) : '—'} />
        <StatRow label="Low 24h" value={low24h != null ? formatUsd(low24h) : '—'} />
      </View>

      <Text style={styles.sectionTitle}>About</Text>
      {isLoading && <Text style={styles.muted}>Loading description…</Text>}
      {isError && (
        <View style={styles.descError}>
          <Text style={styles.muted}>Couldn't load extra details.</Text>
          <Pressable onPress={() => refetch()}>
            <Text style={styles.retryLink}>Retry</Text>
          </Pressable>
        </View>
      )}
      {!isLoading && !isError && (
        <Text style={styles.description}>
          {description && description.length > 0 ? description : 'No description available for this coin.'}
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg },
  icon: { width: 56, height: 56, marginRight: spacing.md },
  headerText: { flex: 1 },
  name: { fontSize: 22, fontWeight: '700', color: colors.text },
  symbol: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  favButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  favButtonActive: { borderColor: colors.accent, backgroundColor: colors.surface },
  favText: { color: colors.textMuted, fontWeight: '600', fontSize: 13 },
  favTextActive: { color: colors.accent },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  price: { fontSize: 28, fontWeight: '700', color: colors.text },
  statsCard: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.md, marginBottom: spacing.lg },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  statLabel: { fontSize: 15, color: colors.textMuted },
  statValue: { fontSize: 15, fontWeight: '600', color: colors.text },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  description: { fontSize: 15, lineHeight: 22, color: colors.text },
  muted: { fontSize: 14, color: colors.textMuted },
  descError: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  retryLink: { fontSize: 14, color: colors.accent, fontWeight: '600' },
});
