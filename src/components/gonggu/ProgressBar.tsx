import { View } from 'react-native';

import { cn } from '@/utils/cn';

interface ProgressBarProps {
  value: number; // 0 ~ 1
  tone?: 'primary' | 'green';
  thin?: boolean; // 4px (기본 6px)
}

// 모집 진행 막대
export default function ProgressBar({ value, tone = 'primary', thin }: ProgressBarProps) {
  const percent = Math.max(0, Math.min(100, value * 100));
  return (
    <View
      className={cn('overflow-hidden rounded-full bg-border', thin ? 'h-1' : 'h-1.5')}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(percent) }}
    >
      {/* 너비가 값에 따라 바뀌어서 style 로 넣는다 */}
      <View
        className={cn('h-full rounded-full', tone === 'green' ? 'bg-green' : 'bg-primary')}
        style={{ width: `${percent}%` }}
      />
    </View>
  );
}
