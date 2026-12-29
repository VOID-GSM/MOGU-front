import { Stack } from 'expo-router';

import { useAuthState } from '@/stores/authStore';

// 로그인 전 화면 묶음. 로그인 단계에 맞는 화면만 열 수 있다
export default function AuthLayout() {
  const { status } = useAuthState();
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={status === 'signedOut'}>
        <Stack.Screen name="login/index" />
        <Stack.Screen name="login/callback" />
        <Stack.Screen name="login/failed" />
      </Stack.Protected>
      <Stack.Protected guard={status === 'needsAgreement'}>
        <Stack.Screen name="login/agreement" />
      </Stack.Protected>
      <Stack.Protected guard={status === 'welcome'}>
        <Stack.Screen name="login/done" />
      </Stack.Protected>
    </Stack>
  );
}
