import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import Header from '@/components/common/Header';
import IconCircle from '@/components/common/IconCircle';
import Notice from '@/components/common/Notice';
import Screen from '@/components/common/Screen';
import { useMyInfo } from '@/hooks/api/useMyInfo';
import { enterHome } from '@/stores/authStore';

// A05 가입 완료
export default function SignUpDoneScreen() {
  const { data: info } = useMyInfo();
  return (
    <Screen
      header={<Header title="가입 완료" back={false} />}
      footer={<Button label="홈으로 가기" onPress={enterHome} />}
    >
      <View className="gap-[18px] pt-6">
        <IconCircle name="checkmark" size="lg" />
        <AppText variant="title" className="!text-[26px] !leading-[34px]">
          {info ? `${info.name}님,\n` : ''}모구에 오신 걸 환영해요!
        </AppText>
        <AppText color="secondary">
          {'이제 우리 학교 구성원과\n필요한 만큼, 부담 없이 나눠요.'}
        </AppText>
      </View>
      <Notice
        title="함께 사는 즐거움, 지금 시작해요"
        body="모집 중인 공구를 둘러보고 마음에 드는 공구에 참여해 보세요."
      />
    </Screen>
  );
}
