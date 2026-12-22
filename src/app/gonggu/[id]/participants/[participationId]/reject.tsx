import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import OrganizerOnlyScreen from '@/components/gonggu/OrganizerOnlyScreen';
import RejectPaymentForm from '@/components/gonggu/RejectPaymentForm';
import { useParticipants } from '@/hooks/api/useParticipants';
import { useRejectPayment } from '@/hooks/api/useRejectPayment';
import type { PaymentRejectReason } from '@/types/participation';

// M14 입금 반려 작성 (개설자 전용)
export default function RejectPaymentScreen() {
  const { id, participationId } = useLocalSearchParams<{ id: string; participationId: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useParticipants(gongguId);
  const rejectPayment = useRejectPayment(gongguId);

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="입금 반려"
        errorMessage={
          isError ? getErrorMessage(error, '참여자 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  if (!data.isOrganizer) return <OrganizerOnlyScreen title="입금 반려" />;

  const participation = data.participants.find((p) => p.id === Number(participationId));
  if (!participation) {
    return (
      <OrganizerOnlyScreen
        title="입금 반려"
        message={{ title: '참여 정보를 찾지 못했어요', body: '참여를 취소했거나 없는 참여자예요.' }}
      />
    );
  }

  const submit = (reason: PaymentRejectReason, message: string) =>
    rejectPayment.mutate(
      { participationId: participation.id, reason, message },
      {
        // 성공하면 입금 확인 화면으로 돌아간다 (상태가 반려로 바뀌어 보인다)
        onSuccess: () =>
          router.canGoBack()
            ? router.back()
            : router.replace({
                pathname: '/gonggu/[id]/participants/[participationId]/payment',
                params: { id: gongguId, participationId: participation.id },
              }),
      },
    );

  return (
    <RejectPaymentForm
      participation={participation}
      submitting={rejectPayment.isPending}
      submitError={rejectPayment.isError ? getErrorMessage(rejectPayment.error) : null}
      onSubmit={submit}
    />
  );
}
