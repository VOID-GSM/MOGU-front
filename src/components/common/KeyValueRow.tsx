import { View } from 'react-native';

import AppText, { type TextColor } from './AppText';

interface KeyValueRowProps {
  label: string; // 왼쪽 항목 이름
  value: string; // 오른쪽 값
  strong?: boolean; // 값을 크게
  valueColor?: TextColor; // 값 색 (기본 ink)
}

// 키-값 한 줄 (신고 금액 · 6,000원 등) — 디자인의 KV
export default function KeyValueRow({
  label,
  value,
  strong,
  valueColor = 'ink',
}: KeyValueRowProps) {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <AppText variant="caption" color="muted">
        {label}
      </AppText>
      <AppText variant={strong ? 'h3' : 'label'} color={valueColor} className="shrink text-right">
        {value}
      </AppText>
    </View>
  );
}
