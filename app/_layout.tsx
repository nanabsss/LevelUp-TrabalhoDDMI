import { Stack } from 'expo-router';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import { cores, fonte } from '../tema';

export default function Layout() {
  const [fonteCarregada] = useFonts({ PressStart2P_400Regular });

  if (!fonteCarregada) return null;

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#2b2b2b' },
        headerTintColor: cores.verde,
        headerTitleStyle: { fontFamily: fonte, fontSize: 12 },
        contentStyle: { backgroundColor: cores.fundo },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: '⛏️ LEVEL UP!',
        }}
      />

      <Stack.Screen
        name="explore"
        options={{
          title: '📖 Como Jogar',
        }}
      />
    </Stack>
  );
}