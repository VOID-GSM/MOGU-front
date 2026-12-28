import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, View } from 'react-native';

import AppText from '@/components/common/AppText';
import Card from '@/components/common/Card';
import Divider from '@/components/common/Divider';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { PayoutAccount } from '@/types/participation';
import { formatWon } from '@/utils/price';

interface PayoutAccountCardProps {
  account: PayoutAccount; // 개설자 계좌
  amount: number; // 보낼 금액
  onCopy: () => void; // '계좌 복사' 눌렀을 때 (복사·토스트는 화면에서 처리)
}

// 입금 안내(B09)의 개설자 계좌 카드
export default function PayoutAccountCard({ account, amount, onCopy }: PayoutAccountCardProps) {
  const colors = useThemeColors();
  return (
    <Card className="gap-2.5">
      <AppText variant="caption" color="muted">
        개설자 계좌
      </AppText>
      <View className="flex-row items-center">
        <AppText variant="bodyStrong" className="flex-1">
          {account.bankName}
        </AppText>
        <Pressable
          onPress={onCopy}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="계좌번호 복사"
          className="h-7 flex-row items-center gap-1 rounded-lg bg-lavender px-2.5 active:opacity-85"
        >
          <Ionicons name="copy-outline" size={13} color={colors.accentText} />
          <AppText variant="micro" color="accentText">
            계좌 복사
          </AppText>
        </Pressable>
      </View>
      <AppText variant="title" selectable className="tracking-[0.5px]">
        {account.accountNumber}
      </AppText>
      <AppText variant="caption" color="muted">
        예금주 {account.accountHolder}
      </AppText>
      <Divider />
      <View className="flex-row items-center justify-between">
        <AppText variant="label" color="secondary">
          보낼 금액
        </AppText>
        <AppText variant="price">{formatWon(amount)}</AppText>
      </View>
    </Card>
  );
}
