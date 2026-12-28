import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { toneBgClass, toneIconColor, type Tone } from '@/constants/tone';
import { useThemeColors } from '@/hooks/useThemeColors';

interface IconCircleProps {
  name: ComponentProps<typeof Ionicons>['name'];
  tone?: Tone; // 기본 primary
}

// 큰 아이콘 원 (완료·안내·빈 화면) — 64px 고정
export default function IconCircle({ name, tone = 'primary' }: IconCircleProps) {
  const colors = useThemeColors();
  return (
    <View className={`h-16 w-16 items-center justify-center rounded-full ${toneBgClass[tone]}`}>
      <Ionicons name={name} size={30} color={colors[toneIconColor[tone]]} />
    </View>
  );
}
