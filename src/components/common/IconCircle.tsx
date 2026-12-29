import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { toneBgClass, toneIconColor, type Tone } from '@/constants/tone';
import { useThemeColors } from '@/hooks/useThemeColors';

interface IconCircleProps {
  name: ComponentProps<typeof Ionicons>['name'];
  tone?: Tone; // 기본 primary
  size?: 'md' | 'lg'; // md 64 / lg 72 (기본 md)
}

const sizeClass = { md: 'h-16 w-16', lg: 'h-[72px] w-[72px]' } as const;
const iconSize = { md: 30, lg: 33 } as const;

// 큰 아이콘 원 (완료·안내·빈 화면)
export default function IconCircle({ name, tone = 'primary', size = 'md' }: IconCircleProps) {
  const colors = useThemeColors();
  return (
    <View
      className={`items-center justify-center rounded-full ${sizeClass[size]} ${toneBgClass[tone]}`}
    >
      <Ionicons name={name} size={iconSize[size]} color={colors[toneIconColor[tone]]} />
    </View>
  );
}
