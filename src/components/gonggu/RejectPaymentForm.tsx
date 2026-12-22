import { useState } from 'react';
import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import ChipGroup from '@/components/common/ChipGroup';
import Field from '@/components/common/Field';
import Header from '@/components/common/Header';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import {
  PAYMENT_REJECT_REASONS,
  type Participation,
  type PaymentRejectReason,
} from '@/types/participation';
import { canReviewPayment } from '@/utils/participation';
import { formatWon } from '@/utils/price';

const MAX_MESSAGE = 200;

// 사유를 고르면 채워 주는 기본 설명 (개설자가 고쳐 쓸 수 있다)
const MESSAGE_TEMPLATE: Record<PaymentRejectReason, string> = {
  '입금자명 불일치':
    '신고된 입금자명으로 계좌 내역을 찾지 못했어요. 입금자명을 확인한 뒤 다시 신고해 주세요.',
  '금액 불일치': '입금된 금액이 확정 금액과 달라요. 금액을 확인한 뒤 다시 신고해 주세요.',
  '입금 내역 없음': '계좌에서 입금 내역을 찾지 못했어요. 송금했는지 확인한 뒤 다시 신고해 주세요.',
};

interface RejectPaymentFormProps {
  participation: Participation;
  submitting: boolean;
  submitError: string | null;
  onSubmit: (reason: PaymentRejectReason, message: string) => void;
}

// M14 입금 반려 작성 (개설자)
export default function RejectPaymentForm({
  participation: p,
  submitting,
  submitError,
  onSubmit,
}: RejectPaymentFormProps) {
  const [reason, setReason] = useState<PaymentRejectReason>('입금자명 불일치');
  const [message, setMessage] = useState(MESSAGE_TEMPLATE['입금자명 불일치']);
  const trimmed = message.trim();
  const reviewable = canReviewPayment(p);

  // 사유를 바꿨을 때, 설명을 직접 고치지 않았다면 새 사유의 기본 설명으로 바꿔 준다
  const changeReason = (next: PaymentRejectReason) => {
    if (message === MESSAGE_TEMPLATE[reason]) setMessage(MESSAGE_TEMPLATE[next]);
    setReason(next);
  };

  return (
    <Screen
      header={<Header title="입금 반려" />}
      footer={
        <Button
          label="반려 알림 보내기"
          onPress={() => onSubmit(reason, trimmed)}
          disabled={!reviewable || trimmed.length === 0}
          loading={submitting}
        />
      }
    >
      <PageTitle
        title="반려 사유를 알려 주세요"
        desc={`${p.participantName} · ${formatWon(p.amount)} 입금 신고`}
      />
      <View className="gap-2">
        <AppText variant="label" color="secondary">
          반려 사유
        </AppText>
        <ChipGroup options={PAYMENT_REJECT_REASONS} value={reason} onChange={changeReason} />
      </View>
      <Field
        value={message}
        onChangeText={setMessage}
        multiline
        maxLength={MAX_MESSAGE}
        placeholder="참여자에게 전달할 내용을 적어 주세요."
        rightLabel={`${message.length}/${MAX_MESSAGE}`}
        error={
          submitError ??
          (!reviewable ? '확인대기 상태의 신고만 반려할 수 있어요.' : undefined) ??
          (trimmed.length === 0 ? '반려 설명을 입력해 주세요.' : undefined)
        }
      />
      <Notice
        icon="paper-plane-outline"
        title="참여자에게 사유가 전달돼요"
        body="입금 기한 안에서 수정 후 재신고할 수 있어요. 기한 내 반려된 금액은 다시 검토해요."
      />
    </Screen>
  );
}
