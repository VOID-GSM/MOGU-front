import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import Header from '@/components/common/Header';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import Toast from '@/components/common/Toast';
import type { MyParticipationResponse } from '@/types/participation';
import {
  canReportPayment,
  PARTICIPATION_STATUS_LABEL,
  PARTICIPATION_STATUS_TONE,
} from '@/utils/participation';

import PaymentDeadlineCard from './PaymentDeadlineCard';
import PayoutAccountCard from './PayoutAccountCard';

interface PaymentGuideViewProps {
  data: MyParticipationResponse;
  toastMessage: string | null;
  onCopyAccount: () => void;
  onReport: () => void; // '입금했어요' → 입금자명 입력 화면
}

// B09 입금 안내 (상태: 입금대기)
export default function PaymentGuideView({
  data,
  toastMessage,
  onCopyAccount,
  onReport,
}: PaymentGuideViewProps) {
  const { participation: p, gonggu, account } = data;
  const canReport = canReportPayment(p);

  return (
    <Screen
      header={<Header title="입금 안내" center />}
      overlay={<Toast message={toastMessage} />}
      footer={
        <View className="gap-2">
          <Button label="입금했어요" onPress={onReport} disabled={!canReport} />
          <AppText variant="caption" color="muted" center>
            {canReport ? '누른 뒤에는 개설자가 확인해요.' : '입금 기한이 지나 신고할 수 없어요.'}
          </AppText>
        </View>
      }
    >
      <PageTitle
        badge={
          <Badge
            label={PARTICIPATION_STATUS_LABEL[p.status]}
            tone={PARTICIPATION_STATUS_TONE[p.status]}
          />
        }
        title={'계좌이체로\n참여를 마무리해 주세요.'}
        desc={`${gonggu.title} · ${p.optionLabel} / ${p.quantity}개`}
      />
      <PaymentDeadlineCard deadline={p.paymentDeadline} />
      <PayoutAccountCard account={account} amount={p.amount} onCopy={onCopyAccount} />
      <Notice
        tone="danger"
        icon="alert-circle-outline"
        title="입금 확인은 개설자가 직접 해요"
        body="입금 금액을 정확히 보내 주세요. 계좌이체 후 아래 버튼을 눌러 신고해 주세요."
      />
    </Screen>
  );
}
