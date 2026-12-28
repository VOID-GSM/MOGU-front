import type { ReactNode } from 'react';
import { View } from 'react-native';

import { toneBgClass, type Tone } from '@/constants/tone';
import { cn } from '@/utils/cn';

type CardTone = Tone | 'surface' | 'lavender';
type CardPadding = 12 | 14 | 16 | 20;

interface CardProps {
  children: ReactNode;
  tone?: CardTone; // 면 색 (기본 surface: 테두리 있는 카드)
  pad?: CardPadding; // 안쪽 여백 (기본 16)
  className?: string; // gap 등 추가 스타일
}

const padClass: Record<CardPadding, string> = {
  12: 'p-3',
  14: 'p-3.5',
  16: 'p-4',
  20: 'p-5',
};

// 기본 카드 면 — surface 는 테두리, 색 톤은 테두리 없이 면 색만
export default function Card({ children, tone = 'surface', pad = 16, className }: CardProps) {
  const bg =
    tone === 'surface'
      ? 'bg-surface border border-border'
      : tone === 'lavender'
        ? 'bg-lavender'
        : toneBgClass[tone];
  return <View className={cn('gap-2 rounded-2xl', bg, padClass[pad], className)}>{children}</View>;
}
