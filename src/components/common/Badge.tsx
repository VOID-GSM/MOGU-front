import { View } from 'react-native';

import { toneBgClass, toneTextColor, type Tone } from '@/constants/tone';

import AppText from './AppText';

interface BadgeProps {
  label: string;
  tone?: Tone; // 색 톤 (기본 neutral)
}

// 상태·태그 배지 (모집중, 입금대기, 확인대기 등)
export default function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return (
    <View className={`h-5 justify-center self-start rounded-md px-2 ${toneBgClass[tone]}`}>
      <AppText variant="micro" color={toneTextColor[tone]}>
        {label}
      </AppText>
    </View>
  );
}
