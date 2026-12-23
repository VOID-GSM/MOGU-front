import { View } from 'react-native';

import { cn } from '@/utils/cn';

import Chip from './Chip';

interface ChipGroupProps<T extends string> {
  options: readonly T[];
  value: T | null; // 선택된 값 (없으면 null)
  onChange: (value: T) => void;
  grow?: boolean; // 한 줄에 같은 너비로
}

// 단일 선택 칩 그룹 (디자인 Chip.tsx 의 ChipGroup 을 값/변경 함수를 밖에서 받도록 바꿈)
export default function ChipGroup<T extends string>({
  options,
  value,
  onChange,
  grow,
}: ChipGroupProps<T>) {
  return (
    <View className={cn('flex-row gap-2', grow ? 'flex-nowrap' : 'flex-wrap')}>
      {options.map((option) => (
        <Chip
          key={option}
          label={option}
          grow={grow}
          selected={value === option}
          onPress={() => onChange(option)}
        />
      ))}
    </View>
  );
}
