// Tailwind(NativeWind) 스타일 불러오기 - 앱이 시작될 때 맨 먼저 한 번 불러와야 className이 적용된다
import '../global.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'nativewind';
import { View } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { themeVars } from '@/constants/colors';

// 앱 준비가 끝날 때까지 시작 화면(스플래시)을 계속 보여 준다
SplashScreen.preventAutoHideAsync();

// 서버 데이터를 저장(캐시)하고 관리하는 React Query 본체
// 컴포넌트 밖에서 한 번만 만들어야 화면이 다시 그려져도 저장된 데이터가 사라지지 않는다
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // 요청이 실패하면 1번만 다시 시도한다
      staleTime: 1000 * 60, // 받아 온 데이터는 1분 동안 새것으로 보고 다시 요청하지 않는다
    },
  },
});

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
