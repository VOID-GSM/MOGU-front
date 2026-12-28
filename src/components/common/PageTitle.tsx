import type { ReactNode } from 'react';
import { View } from 'react-native';

import AppText from './AppText';

interface PageTitleProps {
  title: string; // 큰 제목 (\n 으로 줄바꿈)
  eyebrow?: string; // 제목 위 작은 강조 글자
  desc?: string; // 설명
  badge?: ReactNode; // 제목 위 배지
}

// 화면 상단 eyebrow + 큰 제목 + 설명
export default function PageTitle({ title, eyebrow, desc, badge }: PageTitleProps) {
  return (
    <View className="mb-1 gap-1.5">
      {badge}
      {eyebrow ? (
        <AppText variant="label" color="accentText">
          {eyebrow}
        </AppText>
      ) : null}
      <AppText variant="title">{title}</AppText>
      {desc ? (
        <AppText variant="body" color="secondary">
          {desc}
        </AppText>
      ) : null}
    </View>
  );
}
