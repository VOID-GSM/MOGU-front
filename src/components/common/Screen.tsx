import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '@/utils/cn';

interface ScreenProps {
  header?: ReactNode; // 상단 헤더 (Header)
  children: ReactNode; // 본문
  footer?: ReactNode; // 하단 고정 영역 (CTA 버튼 등)
  scroll?: boolean; // 본문 스크롤 여부 (기본 true)
  contentClassName?: string; // 본문 간격 (기본 gap-4)
  overlay?: ReactNode; // 화면 위에 띄울 토스트·모달
}

// 화면 뼈대: 헤더 + 스크롤 본문 + 하단 고정 CTA (디자인 Layout.tsx 의 Screen)
export default function Screen({
  header,
  children,
  footer,
  scroll = true,
  contentClassName = 'gap-4',
  overlay,
}: ScreenProps) {
  // 노치·홈 인디케이터 영역만큼 여백 (값이 기기마다 달라서 style 로 넣는다)
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      {header}
      {/* 입력창이 있는 화면에서 키보드가 하단 버튼을 가리지 않게 한다 */}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {scroll ? (
          <ScrollView
            className="flex-1"
            contentContainerClassName={cn('p-5 pb-8', contentClassName)}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        ) : (
          <View className={cn('flex-1 p-5', contentClassName)}>{children}</View>
        )}
        {footer ? (
          <View
            className="border-border bg-background px-5 pt-3"
            style={{ paddingBottom: 12 + insets.bottom, borderTopWidth: StyleSheet.hairlineWidth }}
          >
            {footer}
          </View>
        ) : null}
      </KeyboardAvoidingView>
      {overlay}
    </View>
  );
}
