import { useState } from 'react';

import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Field from '@/components/common/Field';
import Header from '@/components/common/Header';
import KeyValueRow from '@/components/common/KeyValueRow';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import type { MyParticipationResponse } from '@/types/participation';
import { canReportPayment } from '@/utils/participation';
import { formatWon } from '@/utils/price';

const MAX_DEPOSITOR_NAME = 20;

interface PaymentReportFormProps {
  data: MyParticipationResponse;
  submitting: boolean; // 신고 요청 중
  submitError: string | null; // 서버 에러 문구
  onSubmit: (depositorName: string) => void;
}

/**
 * 입금자명 입력 후 입금 신고 / 반려 후 재신고
 * 디자인 카탈로그에 없는 화면이라 B09·B11 문구와 컴포넌트로 구성했다. (PR 리뷰 요청사항에 적기)
 */
export default function PaymentReportForm({
  data,
  submitting,
  submitError,
  onSubmit,
}: PaymentReportFormProps) {
  const { participation: p, gonggu } = data;
  const isReReport = p.status === '반려';
  // 기본값: 재신고면 지난번 입금자명, 처음이면 내 이름
  const [name, setName] = useState(p.depositorName ?? p.participantName);
  const trimmed = name.trim();
  const canReport = canReportPayment(p);

  return (
    <Screen
      header={<Header title={isReReport ? '입금 다시 신고' : '입금 신고'} />}
      footer={
        <Button
          label={isReReport ? '수정한 내용으로 다시 신고하기' : '입금 확인 요청하기'}
          onPress={() => onSubmit(trimmed)}
          disabled={!canReport || trimmed.length === 0}
          loading={submitting}
        />
      }
    >
      <PageTitle
        title="입금자명을 확인해 주세요"
        desc="계좌이체할 때 표시된 이름을 적어 주세요. 개설자가 이 이름으로 입금 내역을 찾아요."
      />
      {isReReport && p.rejectReason ? (
        <Notice
          tone="danger"
          icon="alert-circle-outline"
          title={`반려 사유 · ${p.rejectReason}`}
          body={p.rejectMessage ?? undefined}
        />
      ) : null}
      <Card className="gap-2">
        <KeyValueRow label="공구" value={gonggu.title} />
        <KeyValueRow label="보낸 금액" value={formatWon(p.amount)} strong />
      </Card>
      <Field
        label="입금자명"
        value={name}
        onChangeText={setName}
        placeholder="예) 이모구"
        maxLength={MAX_DEPOSITOR_NAME}
        rightLabel={`${name.length}/${MAX_DEPOSITOR_NAME}`}
        error={
          submitError ??
          (!canReport ? '입금 기한이 지나 신고할 수 없어요.' : undefined) ??
          (trimmed.length === 0 ? '입금자명을 입력해 주세요.' : undefined)
        }
      />
      <Notice
        icon="information-circle-outline"
        title="계좌이체는 직접 진행해 주세요"
        body="신고는 송금이 아니에요. 앱은 입금을 자동 확인하지 않아요."
      />
    </Screen>
  );
}
