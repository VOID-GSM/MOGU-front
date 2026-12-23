import { router } from 'expo-router';
import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import Header from '@/components/common/Header';
import IconCircle from '@/components/common/IconCircle';
import Notice from '@/components/common/Notice';
import Screen from '@/components/common/Screen';
import { AUTH_ERROR_MESSAGE } from '@/constants/auth';
import { useDataGsmLogin } from '@/hooks/useDataGsmLogin';
import { useAuthState } from '@/stores/authStore';

const goToStart = () => router.dismissTo('/login');

// A04 로그인 실패
export default function LoginFailedScreen() {
  const { errorCode } = useAuthState();
  const { login, connecting } = useDataGsmLogin();
  return (
    <Screen
      header={<Header title="로그인" onBack={goToStart} />}
      footer={
        <View className="gap-2">
          <Button
            label="DataGSM으로 다시 시도하기"
            icon="school-outline"
            onPress={login}
            loading={connecting}
          />
          <Button label="처음으로" variant="secondary" size="md" onPress={goToStart} />
        </View>
      }
    >
      <View className="gap-4 pt-6">
        <IconCircle name="alert" tone="danger" size="lg" />
        <AppText variant="title">로그인을 완료하지 못했어요</AppText>
        <AppText color="secondary">{AUTH_ERROR_MESSAGE[errorCode ?? 'login_failed']}</AppText>
      </View>
      <Notice
        tone="neutral"
        icon="information-circle-outline"
        title="계속 안 된다면"
        body="DataGSM 계정 상태를 확인하거나 잠시 후 다시 시도해 주세요."
      />
    </Screen>
  );
}
