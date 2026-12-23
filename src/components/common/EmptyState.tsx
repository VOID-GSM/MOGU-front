import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

import AppText from './AppText';
import Button from './Button';

interface EmptyStateProps {
  title: string;
  body: string;
  icon?: ComponentProps<typeof Ionicons>['name'];
  cta?: string; // 버튼 글자 (없으면 버튼 없음)
  onCtaPress?: () => void;
}

// 빈 목록 화면
export default function EmptyState({
  title,
  body,
  icon = 'file-tray-outline',
  cta,
  onCtaPress,
}: EmptyStateProps) {
  const colors = useThemeColors();
  return (
    <View className="items-center gap-2.5 py-12">
      <View className="h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-border">
        <Ionicons name={icon} size={30} color={colors.muted} />
      </View>
      <AppText variant="h3" center>
        {title}
      </AppText>
      <AppText variant="caption" color="muted" center>
        {body}
      </AppText>
      {cta ? (
        <Button
          label={cta}
          variant="secondary"
          size="md"
          onPress={onCtaPress}
          className="mt-2 self-stretch"
        />
      ) : null}
    </View>
  );
}
