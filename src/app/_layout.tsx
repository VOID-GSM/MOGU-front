// Tailwind(NativeWind) 스타일 불러오기 - 앱이 시작될 때 맨 먼저 한 번 불러와야 className이 적용된다
import '../global.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'nativewind';
import { View } from 'react-native';

import { queryClient } from '@/api/queryClient';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { themeVars } from '@/constants/colors';

// 앱 준비가 끝날 때까지 시작 화면(스플래시)을 계속 보여 준다
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // 휴대폰이 다크 모드인지 라이트 모드인지 확인 (NativeWind 기준, 기본은 시스템 설정을 따른다)
  const { colorScheme } = useColorScheme();
  const scheme = colorScheme === 'dark' ? 'dark' : 'light';
  return (
    // 앱 전체에서 React Query 훅(useQuery 등)을 쓸 수 있게 감싼다
    <QueryClientProvider client={queryClient}>
      {/* 다크/라이트 모드에 맞는 테마를 앱 전체에 적용 */}
      <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
        {/* MOGU 색 토큰(CSS 변수)을 넣어서 하위 className 색이 라이트/다크에 맞게 바뀌게 한다 */}
        <View style={themeVars[scheme]} className="flex-1">
          <AnimatedSplashOverlay />
          {/* 탭 묶음((tabs))과 탭 밖 화면(공구 상세 하위 화면 등)을 쌓아서 보여 준다 */}
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
