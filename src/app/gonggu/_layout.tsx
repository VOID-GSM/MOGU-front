import { Stack } from 'expo-router';

// 공구 화면 묶음. 루트에서 이 묶음 전체를 로그인 보호에 넣어서, 여기에 추가한 화면도 자동으로 보호된다
export default function GongguLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
