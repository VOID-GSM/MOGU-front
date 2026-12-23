import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

import AppText from './AppText';

interface HeaderProps {
  title?: string;
  logo?: boolean; // 왼쪽에 MOGU 로고
  back?: boolean; // 뒤로 가기 버튼 (기본 true)
  onBack?: () => void; // 기본: 이전 화면, 없으면 홈
  center?: boolean; // 제목 가운데 정렬
  right?: ReactNode | string; // 오른쪽 영역 (문자열이면 텍스트 버튼)
  onRightPress?: () => void;
}

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

// 화면 상단 헤더 (52px)
export default function Header({
  title,
  logo,
  back = true,
  onBack = goBack,
  center,
  right,
  onRightPress,
}: HeaderProps) {
  const colors = useThemeColors();
  return (
    <View className="h-[52px] flex-row items-center justify-between px-3.5">
      <View className="min-w-[60px] flex-row items-center gap-1.5">
        {back && (
          <Pressable
            onPress={onBack}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="뒤로 가기"
          >
            <Ionicons name="chevron-back" size={24} color={colors.ink} />
          </Pressable>
        )}
        {logo && (
          <AppText variant="h2" color="accentText" weight="800" className="tracking-[1px]">
            MOGU
          </AppText>
        )}
        {!center && title ? (
          <AppText variant="h3" className={back ? 'ml-0.5' : undefined}>
            {title}
          </AppText>
        ) : null}
      </View>
      {center && title ? (
        <AppText variant="h3" center className="absolute inset-x-0 -z-10">
          {title}
        </AppText>
      ) : null}
      <View className="min-w-[60px] flex-row items-center justify-end">
        {typeof right === 'string' ? (
          <Pressable onPress={onRightPress} hitSlop={8} accessibilityRole="button">
            <AppText variant="label" color="accentText">
              {right}
            </AppText>
          </Pressable>
        ) : (
          right
        )}
      </View>
    </View>
  );
}
