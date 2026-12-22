import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import PaymentReportForm from '@/components/gonggu/PaymentReportForm';
import { useMyParticipation } from '@/hooks/api/useMyParticipation';
import { useReportPayment } from '@/hooks/api/useReportPayment';

// 입금자명 입력 → 입금 신고 / 반려 후 재신고 (B09 '입금했어요', B11 '수정 후 입금 다시 신고')
export default function PaymentReportScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useMyParticipation(gongguId);
  const reportPayment = useReportPayment(gongguId);

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="입금 신고"
        errorMessage={
          isError ? getErrorMessage(error, '입금 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  const submit = (depositorName: string) =>
    reportPayment.mutate(
      { participationId: data.participation.id, depositorName },
      {
        // 성공하면 입금 화면으로 돌아간다 (상태가 확인대기로 바뀌어 B10 이 보인다)
        onSuccess: () =>
          router.canGoBack()
            ? router.back()
            : router.replace({ pathname: '/gonggu/[id]/payment', params: { id: gongguId } }),
      },
    );

  return (
    <PaymentReportForm
      data={data}
      submitting={reportPayment.isPending}
      submitError={reportPayment.isError ? getErrorMessage(reportPayment.error) : null}
      onSubmit={submit}
    />
  );
}
