import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

import AppText from './AppText';

interface ToastProps {
  message: string | null; // null 이면 보이지 않는다
  icon?: ComponentProps<typeof Ionicons>['name'];
}

// 하단 토스트 (계좌 복사 완료 등) — Screen 의 overlay 로 넣는다
export default function Toast({ message, icon = 'checkmark-circle' }: ToastProps) {
  const colors = useThemeColors();
  if (!message) return null;
  return (
    <View
      pointerEvents="none"
      className="absolute inset-x-5 bottom-24 items-center"
      accessibilityLiveRegion="polite"
    >
      <View className="h-11 flex-row items-center gap-2 rounded-xl bg-toast px-4">
        <Ionicons name={icon} size={16} color={colors.toastIcon} />
        <AppText variant="label" color="toastText">
          {message}
        </AppText>
      </View>
    </View>
  );
}
