import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import { cn } from '@/utils/cn';

import AppText from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'lg' | 'md' | 'sm';

interface ButtonProps {
  label: string; // 버튼 글자
  onPress?: () => void;
  variant?: ButtonVariant; // 모양 (기본 primary)
  size?: ButtonSize; // 높이 lg 52 / md 44 / sm 34
  disabled?: boolean;
  loading?: boolean; // 요청 중이면 글자 대신 로딩 표시 (누를 수 없음)
  icon?: ComponentProps<typeof Ionicons>['name'];
  flex?: boolean; // 가로로 나란히 둘 때 남은 공간을 채운다
  className?: string;
}

const sizeClass: Record<ButtonSize, string> = {
  lg: 'h-[52px] rounded-[14px]',
  md: 'h-11 rounded-[14px]',
  sm: 'h-[34px] rounded-[10px]',
};

const bgClass: Record<ButtonVariant, string> = {
  primary: 'bg-primary',
  secondary: 'bg-lavender',
  ghost: 'border border-border bg-transparent',
  danger: 'bg-danger-bg',
};

const fgColor = {
  primary: 'onPrimary',
  secondary: 'accentText',
  ghost: 'accentText',
  danger: 'danger',
} as const;

export default function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  loading = false,
  icon,
  flex,
  className,
}: ButtonProps) {
  const colors = useThemeColors();
  const inactive = disabled || loading;
  // 비활성(disabled)일 때는 회색 면 + disabled 글자색 (로딩 중에는 원래 색 유지)
  const fg = disabled ? 'disabled' : fgColor[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      className={cn(
        'items-center justify-center px-4 active:scale-[0.985] active:opacity-85',
        sizeClass[size],
        disabled ? 'bg-gray' : bgClass[variant],
        flex && 'flex-1',
        className,
      )}
    >
      {loading ? (
        <ActivityIndicator color={colors[fg]} />
      ) : (
        <View className="flex-row items-center gap-1.5">
          {icon && <Ionicons name={icon} size={size === 'sm' ? 14 : 18} color={colors[fg]} />}
          <AppText variant={size === 'sm' ? 'micro' : 'bodyStrong'} color={fg} weight="700">
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}
