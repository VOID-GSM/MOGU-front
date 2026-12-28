import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Header from '@/components/common/Header';
import KeyValueRow from '@/components/common/KeyValueRow';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import { toneTextColor } from '@/constants/tone';
import type { MyParticipationResponse } from '@/types/participation';
import { PARTICIPATION_STATUS_LABEL, PARTICIPATION_STATUS_TONE } from '@/utils/participation';
import { formatWon } from '@/utils/price';

interface PaymentReportedViewProps {
  data: MyParticipationResponse;
  onGoMyGonggu: () => void; // '내 공구에서 확인'
  onShowDeadline: () => void; // '입금 마감 안내 보기' → M15
}

// B10 입금 완료 신고 (상태: 확인대기, 입금확인 이후에도 결과 확인용으로 쓴다)
export default function PaymentReportedView({
  data,
  onGoMyGonggu,
  onShowDeadline,
}: PaymentReportedViewProps) {
  const { participation: p, gonggu } = data;
  const waiting = p.status === '확인대기';

  return (
    <Screen
      header={<Header title="입금 확인 요청" />}
      footer={<Button label="내 공구에서 확인" onPress={onGoMyGonggu} />}
    >
      <PageTitle
        title={waiting ? '입금 확인을 요청했어요' : '입금이 확인됐어요'}
        desc={
          waiting
            ? '개설자가 실제 입금 내역을 확인하고 있어요. 확인 결과는 알림으로 알려드려요.'
            : '개설자가 입금 내역을 확인했어요. 수령 안내를 기다려 주세요.'
        }
      />
      <Card className="gap-2">
        <AppText variant="h3">{`${gonggu.title} · ${p.optionLabel} / ${p.quantity}개`}</AppText>
        <KeyValueRow label="신고 금액" value={formatWon(p.amount)} />
        <KeyValueRow label="입금자명" value={p.depositorName ?? '-'} />
        <KeyValueRow
          label="현재 상태"
          value={PARTICIPATION_STATUS_LABEL[p.status]}
          valueColor={toneTextColor[PARTICIPATION_STATUS_TONE[p.status]]}
        />
      </Card>
      <Notice
        icon="information-circle-outline"
        title="계좌이체는 직접 진행해 주세요"
        body="신고는 송금이 아니에요. 앱은 입금을 자동 확인하지 않아요."
      />
      {/* 입금이 확인된 뒤에는 마감 안내가 필요 없다 */}
      {waiting ? (
        <Button
          label="입금 마감 안내 보기"
          variant="secondary"
          size="md"
          onPress={onShowDeadline}
        />
      ) : null}
    </Screen>
  );
}
