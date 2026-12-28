import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, View } from 'react-native';

import AppText from '@/components/common/AppText';
import Badge from '@/components/common/Badge';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Participation } from '@/types/participation';
import { cn } from '@/utils/cn';
import { PARTICIPATION_STATUS_LABEL, PARTICIPATION_STATUS_TONE } from '@/utils/participation';
import { formatWon } from '@/utils/price';

interface ParticipantPaymentRowProps {
  participation: Participation;
  onPress: () => void; // 입금 확인 화면(M13)으로 이동
}

/**
 * 참여자 입금 상태 한 줄 (개설자 관리 M04 의 '입금 확인' 목록용)
 * 확인대기(신고가 들어온 건)는 강조해서 먼저 눈에 띄게 한다.
 */
export default function ParticipantPaymentRow({
  participation: p,
  onPress,
}: ParticipantPaymentRowProps) {
  const colors = useThemeColors();
  const pending = p.status === '확인대기';
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${p.participantName} 입금 ${PARTICIPATION_STATUS_LABEL[p.status]}`}
      className={cn(
        'flex-row items-center gap-2 rounded-xl border p-3 active:opacity-85',
        pending ? 'border-orange/30 bg-orange-bg' : 'border-border bg-gray',
      )}
    >
      <View className="flex-1 gap-0.5">
        <AppText variant="label">
          {p.department ? `${p.participantName} · ${p.department}` : p.participantName}
        </AppText>
        <AppText variant="micro" color="muted" weight="400">
          {`${p.optionLabel} · ${p.quantity}개 · ${formatWon(p.amount)}`}
        </AppText>
      </View>
      <Badge
        label={PARTICIPATION_STATUS_LABEL[p.status]}
        tone={PARTICIPATION_STATUS_TONE[p.status]}
      />
      <Ionicons name="chevron-forward" size={16} color={colors.muted} />
    </Pressable>
  );
}
