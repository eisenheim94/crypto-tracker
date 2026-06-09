import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import { CoinListScreen } from '../screens/CoinListScreen';
import { CoinDetailsScreen } from '../screens/CoinDetailsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CoinList" component={CoinListScreen} options={{ title: 'Crypto Tracker' }} />
      <Stack.Screen
        name="CoinDetails"
        component={CoinDetailsScreen}
        options={{ title: 'Details', headerBackButtonDisplayMode: 'minimal' }}
      />
    </Stack.Navigator>
  );
}
