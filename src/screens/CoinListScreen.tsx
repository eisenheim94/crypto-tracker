import { useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useCoinsQuery } from '../hooks/useCoinsQuery';
import { useCoinSearch } from '../hooks/useCoinSearch';
import { useFavorites } from '../hooks/useFavorites';
import { useFavoritesFirst } from '../hooks/useFavoritesFirst';
import { CoinListItem } from '../components/CoinListItem';
import { SearchBar } from '../components/SearchBar';
import { StateView } from '../components/StateView';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'CoinList'>;

export function CoinListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { data, isLoading, isError, refetch, isRefetching } = useCoinsQuery();
  const [query, setQuery] = useState('');
  const filtered = useCoinSearch(data ?? [], query);
  const { ids: favoriteIds, isFavorite } = useFavorites();
  const coins = useFavoritesFirst(filtered, favoriteIds);

  if (isLoading) {
    return <StateView variant="loading" />;
  }
  if (isError) {
    return (
      <StateView
        variant="error"
        message="Couldn't load coins. Check your connection and try again."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} />
      <FlatList
        data={coins}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CoinListItem
            coin={item}
            isFavorite={isFavorite(item.id)}
            onPress={() => navigation.navigate('CoinDetails', { coin: item })}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<StateView variant="empty" message="No coins match your search." />}
        contentContainerStyle={[
          { paddingBottom: insets.bottom + spacing.md },
          coins.length === 0 && styles.emptyContent,
        ]}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} tintColor={colors.accent} />
        }
        keyboardDismissMode="on-drag"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border, marginLeft: 64 },
  emptyContent: { flexGrow: 1 },
});
