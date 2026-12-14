// Tailwind(NativeWind) 스타일 불러오기 - 앱이 시작될 때 맨 먼저 한 번 불러와야 className이 적용된다
import '../global.css';

import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';

// 앱 준비가 끝날 때까지 시작 화면(스플래시)을 계속 보여 준다
SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  // 휴대폰이 다크 모드인지 라이트 모드인지 확인
  const colorScheme = useColorScheme();
  return (
    // 다크/라이트 모드에 맞는 테마를 앱 전체에 적용
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}
