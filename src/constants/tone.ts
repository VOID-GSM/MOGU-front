import type { TextColor } from '@/components/common/AppText';
import type { ColorRole } from '@/constants/colors';

// 배지·카드·안내 박스에 쓰는 색 톤 (디자인 Display.tsx 의 Tone)
export type Tone = 'primary' | 'green' | 'orange' | 'danger' | 'neutral';

// 톤별 면 색 (className)
export const toneBgClass: Record<Tone, string> = {
  primary: 'bg-lavender',
  green: 'bg-green-bg',
  orange: 'bg-orange-bg',
  danger: 'bg-danger-bg',
  neutral: 'bg-gray',
};

// 톤별 글자 색 (AppText color)
export const toneTextColor: Record<Tone, TextColor> = {
  primary: 'accentText',
  green: 'green',
  orange: 'orange',
  danger: 'danger',
  neutral: 'muted',
};

// 톤별 아이콘 색 (useThemeColors() 키)
export const toneIconColor: Record<Tone, ColorRole> = {
  primary: 'accentText',
  green: 'green',
  orange: 'orange',
  danger: 'danger',
  neutral: 'muted',
};
