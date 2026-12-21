import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, View } from 'react-native';

import AppText from '@/components/common/AppText';
import { useThemeColors } from '@/hooks/useThemeColors';
import { cn } from '@/utils/cn';

interface PickupCheckRowProps {
  name: string; // 김모구 · 식품영양학과
  sub: string; // 비대면 · 보관함 A-03
  checked: boolean; // 수령 완료 여부 (서버 값)
  onToggle: () => void; // 누르면 수령 체크·해제 요청
  disabled?: boolean; // 요청 중에는 다시 누르지 못하게
}

/**
 * 수령 체크 한 줄 (개설자 수령 체크리스트 M17)
 * 상태를 직접 들고 있지 않고 checked 를 그대로 그린다. 서버에 반영된 뒤 목록이 다시 불러와지면 바뀐다.
 */
export default function PickupCheckRow({
  name,
  sub,
  checked,
  onToggle,
  disabled,
}: PickupCheckRowProps) {
  const colors = useThemeColors();
  return (
    <Pressable
      onPress={onToggle}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
      accessibilityLabel={`${name} 수령 ${checked ? '완료' : '전'}`}
      className={cn(
        'flex-row items-center gap-2 rounded-xl border p-3 active:opacity-85',
        checked ? 'border-green/30 bg-green-bg' : 'border-border bg-gray',
        disabled && 'opacity-60',
      )}
    >
      <View className="flex-1 gap-0.5">
        <AppText variant="label">{name}</AppText>
        <AppText variant="micro" color="muted" weight="400">
          {sub}
        </AppText>
      </View>
      <View className="flex-row items-center gap-1">
        <Ionicons
          name={checked ? 'checkmark-circle' : 'ellipse-outline'}
          size={18}
          color={checked ? colors.green : colors.muted}
        />
        <AppText variant="micro" color={checked ? 'green' : 'muted'}>
          {checked ? '수령 완료' : '수령 전'}
        </AppText>
      </View>
    </Pressable>
  );
}
