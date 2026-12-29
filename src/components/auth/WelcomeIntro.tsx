import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Card from '@/components/common/Card';

const CATEGORIES = ['식품', '생활용품', '문구', '디지털'];

// A01 서비스 소개
export default function WelcomeIntro() {
  return (
    <>
      <View className="gap-3.5 pt-7">
        <AppText
          variant="display"
          color="accentText"
          className="!text-[40px] !leading-[46px] !tracking-[2px]"
        >
          MOGU
        </AppText>
        <AppText variant="label" color="accentText">
          우리 학교 공동구매
        </AppText>
        <AppText variant="display">{'같이 사면,\n더 가벼워지는 일상'}</AppText>
        <AppText color="secondary">
          {'학교 구성원과 필요한 만큼 나누고,\n배송비 부담도 함께 줄여요.'}
        </AppText>
      </View>
      <Card tone="lavender" pad={20} className="mt-5 !gap-1.5">
        <AppText variant="h3" color="accentText">
          필요한 만큼만, 합리적으로
        </AppText>
        <AppText variant="caption" color="secondary">
          {'식품부터 생활용품까지\n우리 학교에서 가볍게 나눠요.'}
        </AppText>
        <View className="mt-2 flex-row gap-1.5">
          {CATEGORIES.map((category) => (
            <View
              key={category}
              className="h-[26px] justify-center rounded-[13px] bg-surface px-2.5"
            >
              <AppText variant="micro" color="secondary">
                {category}
              </AppText>
            </View>
          ))}
        </View>
      </Card>
    </>
  );
}
