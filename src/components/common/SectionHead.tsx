import { Pressable, View } from 'react-native';

import AppText from './AppText';

interface SectionHeadProps {
  title: string;
  sub?: string; // 제목 아래 보조 설명
  action?: string; // 오른쪽 링크 글자 (예: 전체 보기)
  onActionPress?: () => void;
}

// 섹션 제목 줄
export default function SectionHead({ title, sub, action, onActionPress }: SectionHeadProps) {
  return (
    <View className="flex-row items-end justify-between">
      <View className="gap-0.5">
        <AppText variant="h3">{title}</AppText>
        {sub ? (
          <AppText variant="caption" color="muted">
            {sub}
          </AppText>
        ) : null}
      </View>
      {action ? (
        <Pressable onPress={onActionPress} hitSlop={8} accessibilityRole="button">
          <AppText variant="caption" color="muted" weight="600">
            {action} ›
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
