import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Header from '@/components/common/Header';
import KeyValueRow from '@/components/common/KeyValueRow';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import type { MyParticipationResponse } from '@/types/participation';
import { formatDateTime } from '@/utils/date';
import { PARTICIPATION_STATUS_LABEL } from '@/utils/participation';
import { formatWon } from '@/utils/price';

interface PaymentExpiredViewProps {
  data: MyParticipationResponse;
  onGoMyGonggu: () => void; // '내 공구로'
}

// B14 입금 기한 초과 · 자동 취소 안내 (상태: 기한초과)
export default function PaymentExpiredView({ data, onGoMyGonggu }: PaymentExpiredViewProps) {
  const { participation: p } = data;
  return (
    <Screen
      header={<Header title="자동 취소 안내" />}
      footer={<Button label="내 공구로" onPress={onGoMyGonggu} />}
    >
      <PageTitle
        title={'입금 기한이 지나\n자동 취소됐어요'}
        desc="마감 시각까지 입금 확인 요청이 없어 참여가 자동 취소되었어요."
      />
      <Card tone="danger" className="gap-2">
        <KeyValueRow label="입금 기한" value={formatDateTime(p.paymentDeadline)} />
        <KeyValueRow label="예상 금액" value={formatWon(p.amount)} />
        <KeyValueRow
          label="현재 상태"
          value={PARTICIPATION_STATUS_LABEL[p.status]}
          valueColor="danger"
        />
      </Card>
      <Notice
        icon="help-circle-outline"
        title="이미 송금했다면"
        body="자동 취소되었어도 입금 기록이 있다면 개설자에게 거래 내역과 함께 문의해 주세요."
      />
    </Screen>
  );
}
