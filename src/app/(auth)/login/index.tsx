import { View } from 'react-native';

import WelcomeIntro from '@/components/auth/WelcomeIntro';
import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import Header from '@/components/common/Header';
import Screen from '@/components/common/Screen';
import { useDataGsmLogin } from '@/hooks/useDataGsmLogin';

// A01 시작
export default function LoginScreen() {
  const { login, connecting } = useDataGsmLogin();
  return (
    <Screen
      header={<Header back={false} logo />}
      footer={
        <View className="gap-2.5">
          <Button
            label="DataGSM으로 시작하기"
            icon="school-outline"
            onPress={login}
            loading={connecting}
          />
          <AppText variant="caption" color="muted" center>
            학교 DataGSM 계정으로만 이용할 수 있어요.
          </AppText>
        </View>
      }
    >
      <WelcomeIntro />
    </Screen>
  );
}
