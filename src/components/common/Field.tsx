import { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import { cn } from '@/utils/cn';

import AppText from './AppText';

interface FieldProps {
  value: string;
  onChangeText: (text: string) => void;
  label?: string; // 입력창 위 이름
  rightLabel?: string; // 이름 오른쪽 보조 글자 (글자 수 등)
  placeholder?: string;
  error?: string; // 있으면 빨간 테두리 + 에러 문구
  helper?: string; // 입력창 아래 도움말
  multiline?: boolean; // 여러 줄 입력 (높이 124)
  suffix?: string; // 입력창 오른쪽 단위 (원, 명)
  maxLength?: number;
  editable?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
}

// 입력창 (디자인 Input.tsx 의 Field 를 값/변경 함수를 밖에서 받도록 바꿈)
export default function Field({
  value,
  onChangeText,
  label,
  rightLabel,
  placeholder,
  error,
  helper,
  multiline,
  suffix,
  maxLength,
  editable = true,
  keyboardType,
}: FieldProps) {
  const colors = useThemeColors();
  const [focused, setFocused] = useState(false);
  return (
    <View className="gap-1.5">
      {label || rightLabel ? (
        <View className="flex-row items-center justify-between">
          <AppText variant="label" color="secondary">
            {label ?? ''}
          </AppText>
          {rightLabel ? (
            <AppText variant="caption" color="muted">
              {rightLabel}
            </AppText>
          ) : null}
        </View>
      ) : null}
      <View
        className={cn(
          'min-h-[50px] flex-row items-center gap-2 rounded-xl border-[1.5px] bg-gray px-3.5',
          error ? 'border-danger' : focused ? 'border-primary' : 'border-transparent',
          multiline && 'h-[124px] items-stretch',
          !editable && 'opacity-60',
        )}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          multiline={multiline}
          maxLength={maxLength}
          editable={editable}
          keyboardType={keyboardType}
          accessibilityLabel={label}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          textAlignVertical={multiline ? 'top' : 'center'}
          className={cn('flex-1 py-0 text-body text-ink', multiline && 'h-full py-3')}
        />
        {suffix ? (
          <AppText variant="label" color="muted">
            {suffix}
          </AppText>
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" color="danger">
          {error}
        </AppText>
      ) : helper ? (
        <AppText variant="caption" color="muted">
          {helper}
        </AppText>
      ) : null}
    </View>
  );
}
