import { Pressable } from 'react-native';

import { cn } from '@/utils/cn';

import AppText from './AppText';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  grow?: boolean; // 가로로 같은 너비로 늘린다
}

// 선택 칩 (반려 사유, 옵션 등)
export default function Chip({ label, selected, onPress, grow }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      className={cn(
        'h-[34px] items-center justify-center rounded-full border px-3.5',
        selected ? 'border-primary bg-primary' : 'border-border bg-gray',
        grow && 'flex-1',
      )}
    >
      <AppText variant="label" color={selected ? 'onPrimary' : 'secondary'} center>
        {label}
      </AppText>
    </Pressable>
  );
}
