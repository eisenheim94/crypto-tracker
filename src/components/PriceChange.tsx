import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

interface PriceChangeProps {
  value: number | null;
}

export function PriceChange({ value }: PriceChangeProps) {
  if (value == null) {
    return <Text style={styles.muted}>—</Text>;
  }
  const positive = value >= 0;
  return (
    <Text style={[styles.text, { color: positive ? colors.positive : colors.negative }]}>
      {positive ? '+' : ''}
      {value.toFixed(2)}%
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { fontSize: 14, fontWeight: '600' },
  muted: { fontSize: 14, color: colors.textMuted },
});
