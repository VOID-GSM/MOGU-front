import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Card from '@/components/common/Card';
import { useCountdown } from '@/hooks/useCountdown';
import { formatDateTime, formatRemaining } from '@/utils/date';

interface PaymentDeadlineCardProps {
  deadline: string; // 입금 기한 (ISO)
  large?: boolean; // 입금 마감 안내(M15)처럼 크게
}

// 숫자 폭을 고정해서 초가 바뀔 때 글자가 흔들리지 않게 한다 (NativeWind 로 안 되는 속성)
const tabularNums = { fontVariant: ['tabular-nums' as const] };

// 입금 기한 카운트다운 카드 (B09 / M15)
export default function PaymentDeadlineCard({ deadline, large }: PaymentDeadlineCardProps) {
  const { remainingMs, expired } = useCountdown(deadline);
  const remaining = formatRemaining(remainingMs);
  const until = formatDateTime(deadline);

  if (large) {
    return (
      <Card tone="orange" pad={20} className="gap-1">
        <AppText variant="label" color="orange">
          {expired ? '입금 마감' : '입금 마감까지'}
        </AppText>
        <AppText
          variant="display"
          color="orange"
          style={tabularNums}
          accessibilityLabel={`남은 시간 ${remaining}`}
        >
          {remaining}
        </AppText>
        <AppText variant="bodyStrong" color="orange">
          {until}까지
        </AppText>
      </Card>
    );
  }

  return (
    <Card tone="orange" className="gap-1">
      <View className="flex-row items-center">
        <AppText variant="label" color="orange" className="flex-1">
          {expired ? '입금 기한이 지났어요' : '입금 기한까지'}
        </AppText>
        <AppText
          variant="title"
          color="orange"
          style={tabularNums}
          accessibilityLabel={`남은 시간 ${remaining}`}
        >
          {remaining}
        </AppText>
      </View>
      <AppText variant="caption" color="orange">
        {until}까지 입금해 주세요.
      </AppText>
    </Card>
  );
}
