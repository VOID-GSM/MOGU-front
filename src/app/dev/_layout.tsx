import { Stack } from 'expo-router';

// [임시 확인용] 화면 묶음. src/app/dev 를 지울 때 루트 레이아웃의 dev 줄도 함께 지운다
export default function DevLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
