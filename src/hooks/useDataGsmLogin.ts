import { router } from 'expo-router';
import { Platform } from 'react-native';

import { getAuthState, startLogin, useAuthState } from '@/stores/authStore';

// 'DataGSM으로 시작하기 / 다시 시도하기' 버튼에서 쓰는 훅
export const useDataGsmLogin = () => {
  const { connecting } = useAuthState();
  const login = async () => {
    const done = startLogin();
    // 앱은 A02 로 이동한다. 결과에 따른 이동은 콜백 화면이 한다
    if (Platform.OS !== 'web') {
      router.navigate('/login/callback');
      return;
    }
    // 웹은 페이지가 바로 DataGSM 으로 바뀌므로 버튼에만 로딩을 보여 준다
    // 로그인 주소를 받지 못해 페이지를 떠나지 못했으면 A04 로 보낸다
    await done;
    if (getAuthState().errorCode) router.navigate('/login/failed');
  };
  return { login, connecting };
};
