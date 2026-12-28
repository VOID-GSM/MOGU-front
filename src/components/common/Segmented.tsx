import { Pressable, View } from 'react-native';

import { cn } from '@/utils/cn';

import AppText from './AppText';

interface SegmentedProps<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

// 세그먼트 탭 (비대면/대면, 입금 확인/수령 체크 등)
export default function Segmented<T extends string>({
  options,
  value,
  onChange,
}: SegmentedProps<T>) {
  return (
    <View className="flex-row gap-1 rounded-xl bg-gray p-1">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            className={cn(
              'h-9 flex-1 items-center justify-center rounded-[9px]',
              active && 'bg-surface shadow-sm',
            )}
          >
            <AppText variant="label" color={active ? 'ink' : 'muted'} center>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
