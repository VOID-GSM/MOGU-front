import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

import AppText from './AppText';

interface CheckRowProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

// 체크 한 줄 (약관 동의 등)
export default function CheckRow({ label, checked, onChange, disabled }: CheckRowProps) {
  const colors = useThemeColors();
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled: !!disabled }}
      aria-checked={checked}
      className="flex-row items-center gap-2.5 py-2"
    >
      <Ionicons
        name={checked ? 'checkmark-circle' : 'ellipse-outline'}
        size={22}
        color={checked ? colors.primary : colors.muted}
      />
      <AppText className="flex-1">{label}</AppText>
      {/* TODO: 약관 내용 화면이 정해지면 눌러서 볼 수 있게 연결한다 */}
      <Ionicons name="chevron-forward" size={16} color={colors.muted} />
    </Pressable>
  );
}
