import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { useEffect } from 'react';
import 'react-native-gesture-handler';
import { initDatabase } from './src/db/db';
import DrawerNav from './src/navigation/DrawerNav';
import colors from './src/theme/colors';

export default function App() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_700Bold });

  useEffect(() => {
    initDatabase();
  }, []);

  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: 'rgba(255,255,255,0.08)',
    },
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <NavigationContainer theme={navTheme}>
      <DrawerNav />
    </NavigationContainer>
  );
}