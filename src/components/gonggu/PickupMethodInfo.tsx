import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import type { PickupInfo } from '@/types/participation';
import { formatDate, formatDateTime, formatTime } from '@/utils/date';

interface PickupMethodInfoProps {
  pickup: PickupInfo | null; // 아직 정해지지 않았으면 null
}

// 수령 안내 문구: '비대면 · 학생회관 1층 보관함 B-02\n11.23(월) 20:00까지 수령해 주세요.'
const describe = (p: PickupInfo) =>
  p.method === '대면' && p.startAt
    ? `대면 · ${p.place}\n${formatDate(p.startAt)} ${formatTime(p.startAt)} ~ ${formatTime(p.endAt)}에 만나요.`
    : `${p.method} · ${p.place}\n${formatDateTime(p.endAt)}까지 수령해 주세요.`;

// 공구 상세의 '수령 방법' 블록 (B08 / B15)
export default function PickupMethodInfo({ pickup }: PickupMethodInfoProps) {
  return (
    <View className="gap-1.5">
      <AppText variant="h3">수령 방법</AppText>
      <AppText variant="body" color="secondary">
        {pickup ? describe(pickup) : '개설자가 수령 방법을 정하면 알려드려요.'}
      </AppText>
    </View>
  );
}
