import AppText from '@/components/common/AppText';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Header from '@/components/common/Header';
import KeyValueRow from '@/components/common/KeyValueRow';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import Toast from '@/components/common/Toast';
import type { Participation } from '@/types/participation';
import { formatShortDateTime } from '@/utils/date';
import {
  canReviewPayment,
  PARTICIPATION_STATUS_LABEL,
  PARTICIPATION_STATUS_TONE,
} from '@/utils/participation';
import { formatWon } from '@/utils/price';

interface PaymentReviewViewProps {
  participation: Participation;
  confirming: boolean; // 입금 확인 요청 중
  errorMessage: string | null; // 확인 실패 문구
  toastMessage: string | null;
  onConfirm: () => void; // '입금 확인하기'
  onReject: () => void; // '입금 반려하기' → 반려 작성 화면
  onGoManage: () => void; // '개설자 관리'
}

// 이미 처리됐거나 아직 신고 전일 때 안내 문구
const doneMessage = (p: Participation) =>
  p.status === '입금대기'
    ? { title: '아직 입금 신고가 없어요', body: '참여자가 ‘입금했어요’를 누르면 확인할 수 있어요.' }
    : p.status === '반려'
      ? {
          title: '반려한 신고예요',
          body: '참여자가 수정 후 다시 신고하면 여기서 확인할 수 있어요.',
        }
      : p.status === '기한초과'
        ? {
            title: '입금 기한이 지나 자동 취소됐어요',
            body: '이 참여자는 더 이상 확인할 수 없어요.',
          }
        : { title: '입금을 확인했어요', body: '수령 체크리스트에서 수령 여부를 확인해 주세요.' };

// M13 참여자 입금 확인 (개설자)
export default function PaymentReviewView({
  participation: p,
  confirming,
  errorMessage,
  toastMessage,
  onConfirm,
  onReject,
  onGoManage,
}: PaymentReviewViewProps) {
  // 확인대기(신고가 들어온 건)일 때만 확인·반려 버튼을 누를 수 있다
  const reviewable = canReviewPayment(p);
  const done = doneMessage(p);

  return (
    <Screen
      header={<Header title="입금 확인" />}
      overlay={<Toast message={toastMessage} />}
      footer={<Button label="개설자 관리" variant="secondary" onPress={onGoManage} />}
    >
      <PageTitle
        badge={
          <Badge
            label={PARTICIPATION_STATUS_LABEL[p.status]}
            tone={PARTICIPATION_STATUS_TONE[p.status]}
          />
        }
        title="실제 입금 내역을 확인해요"
      />
      <Card tone="lavender" className="gap-2">
        <AppText variant="h3">
          {p.department ? `${p.participantName} · ${p.department}` : p.participantName}
        </AppText>
        <KeyValueRow
          label="옵션"
          value={`${p.optionLabel} · ${p.quantity}개 · ${formatWon(p.amount)}`}
        />
        <KeyValueRow label="입금자명" value={p.depositorName ?? '-'} />
        <KeyValueRow
          label="신고 시각"
          value={p.reportedAt ? formatShortDateTime(p.reportedAt) : '-'}
        />
        {p.reportCount > 1 ? (
          <KeyValueRow label="신고 횟수" value={`${p.reportCount}번째 신고`} valueColor="orange" />
        ) : null}
      </Card>
      <AppText variant="caption" color="muted">
        계좌 거래 내역에서 금액과 입금자명을 직접 대조해 주세요. 앱이 자동으로 확인하지 않아요.
      </AppText>
      {reviewable ? (
        <>
          <Button label="입금 확인하기" onPress={onConfirm} loading={confirming} />
          <Button
            label="입금 반려하기"
            variant="danger"
            size="md"
            onPress={onReject}
            disabled={confirming}
          />
          {errorMessage ? (
            <AppText variant="caption" color="danger" center>
              {errorMessage}
            </AppText>
          ) : null}
        </>
      ) : (
        <Notice
          tone={PARTICIPATION_STATUS_TONE[p.status]}
          icon="information-circle-outline"
          title={done.title}
          body={done.body}
        />
      )}
    </Screen>
  );
}
