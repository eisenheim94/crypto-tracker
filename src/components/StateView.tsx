import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type Props =
  | { variant: 'loading' }
  | { variant: 'error'; message?: string; onRetry?: () => void }
  | { variant: 'empty'; message?: string };

export function StateView(props: Props) {
  if (props.variant === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }
  if (props.variant === 'empty') {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>{props.message ?? 'Nothing here yet.'}</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{props.message ?? 'Something went wrong.'}</Text>
      {props.onRetry && (
        <Pressable style={styles.button} onPress={props.onRetry}>
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  message: { fontSize: 16, color: colors.textMuted, textAlign: 'center', marginBottom: spacing.lg },
  button: { backgroundColor: colors.accent, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: 8 },
  buttonText: { color: '#FFFFFF', fontWeight: '600' },
});
