import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Header from '@/components/common/Header';
import KeyValueRow from '@/components/common/KeyValueRow';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import type { MyParticipationResponse } from '@/types/participation';
import { formatShortDateTime } from '@/utils/date';
import { canReportPayment } from '@/utils/participation';
import { formatWon } from '@/utils/price';

interface PaymentRejectedViewProps {
  data: MyParticipationResponse;
  onReReport: () => void; // '수정 후 입금 다시 신고' → 입금자명 입력 화면
  onShowDeadline: () => void; // '입금 기한 초과 안내' → M15
}

// B11 입금 반려 안내 (상태: 반려)
export default function PaymentRejectedView({
  data,
  onReReport,
  onShowDeadline,
}: PaymentRejectedViewProps) {
  const { participation: p } = data;
  const canReport = canReportPayment(p);

  return (
    <Screen
      header={<Header title="입금을 다시 확인해 주세요" />}
      footer={<Button label="수정 후 입금 다시 신고" onPress={onReReport} disabled={!canReport} />}
    >
      <PageTitle
        title={'입금 내역을\n다시 확인해 주세요'}
        desc="개설자가 아래 사유로 입금 확인을 반려했어요. 내용을 확인한 뒤 다시 신고해 주세요."
      />
      <Card tone="danger" className="gap-2">
        <View className="flex-row items-center justify-between">
          <AppText variant="label" color="danger">
            반려 사유
          </AppText>
          <AppText variant="label" color="danger">
            {p.rejectReason ?? '-'}
          </AppText>
        </View>
        {p.rejectMessage ? (
          <AppText variant="caption" color="secondary">
            {p.rejectMessage}
          </AppText>
        ) : null}
        <KeyValueRow label="신고 입금자명" value={p.depositorName ?? '-'} />
        <KeyValueRow label="확인 요청 금액" value={formatWon(p.amount)} />
        <KeyValueRow label="다시 신고 가능 기한" value={formatShortDateTime(p.paymentDeadline)} />
      </Card>
      <Button label="입금 기한 초과 안내" variant="secondary" size="md" onPress={onShowDeadline} />
    </Screen>
  );
}
