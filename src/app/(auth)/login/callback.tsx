import { router } from 'expo-router';
import { useEffect } from 'react';

import ConnectingView from '@/components/auth/ConnectingView';
import Header from '@/components/common/Header';
import Screen from '@/components/common/Screen';
import { cancelLogin, useAuthState } from '@/stores/authStore';

// A02 DataGSM 연결 중 (로그인 콜백 주소)
// 결과 처리는 authStore 가 하고, 이 화면은 끝난 뒤 어디로 갈지만 정한다
// 성공하면 로그인 상태가 바뀌어 라우트 보호가 A03 이나 홈으로 보낸다
export default function LoginCallbackScreen() {
  const { status, connecting, errorCode } = useAuthState();

  useEffect(() => {
    if (status !== 'signedOut' || connecting) return;
    if (errorCode) router.replace('/login/failed');
    else router.dismissTo('/login');
  }, [status, connecting, errorCode]);

  return (
    <Screen header={<Header title="로그인" onBack={() => void cancelLogin()} />} scroll={false}>
      <ConnectingView />
    </Screen>
  );
}
