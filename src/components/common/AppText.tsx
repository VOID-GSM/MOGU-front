import { Text, type TextProps } from 'react-native';

import { cn } from '@/utils/cn';

// 타이포 토큰 (tailwind.config.js 의 fontSize 와 1:1)
export type TextVariant =
  | 'display'
  | 'title'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodyStrong'
  | 'label'
  | 'caption'
  | 'micro'
  | 'price';

// 글자에 쓰는 색 역할
export type TextColor =
  | 'ink'
  | 'secondary'
  | 'muted'
  | 'accentText'
  | 'onPrimary'
  | 'green'
  | 'orange'
  | 'danger'
  | 'disabled'
  | 'toastText';

// tailwind가 클래스를 찾을 수 있게 전체 클래스 이름을 그대로 적는다
const variantClass: Record<TextVariant, string> = {
  display: 'text-display',
  title: 'text-title',
  h2: 'text-h2',
  h3: 'text-h3',
  body: 'text-body',
  bodyStrong: 'text-body-strong',
  label: 'text-label',
  caption: 'text-caption',
  micro: 'text-micro',
  price: 'text-price',
};

const colorClass: Record<TextColor, string> = {
  ink: 'text-ink',
  secondary: 'text-secondary',
  muted: 'text-muted',
  accentText: 'text-accent-text',
  onPrimary: 'text-on-primary',
  green: 'text-green',
  orange: 'text-orange',
  danger: 'text-danger',
  disabled: 'text-disabled',
  toastText: 'text-toast-text',
};

const weightClass = {
  '400': 'font-normal',
  '600': 'font-semibold',
  '700': 'font-bold',
  '800': 'font-extrabold',
} as const;

interface AppTextProps extends TextProps {
  variant?: TextVariant; // 글자 크기·굵기 (기본 body)
  color?: TextColor; // 글자 색 (기본 ink)
  center?: boolean; // 가운데 정렬
  weight?: keyof typeof weightClass; // 굵기만 따로 바꿀 때
  className?: string;
}

// 테마 토큰을 쓰는 기본 텍스트 (디자인의 T)
export default function AppText({
  variant = 'body',
  color = 'ink',
  center,
  weight,
  className,
  ...rest
}: AppTextProps) {
  return (
    <Text
      {...rest}
      className={cn(
        variantClass[variant],
        colorClass[color],
        center && 'text-center',
        weight && weightClass[weight],
        className,
      )}
    />
  );
}
