import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import OrganizerOnlyScreen from '@/components/gonggu/OrganizerOnlyScreen';
import PaymentReviewView from '@/components/gonggu/PaymentReviewView';
import { useConfirmPayment } from '@/hooks/api/useConfirmPayment';
import { useParticipants } from '@/hooks/api/useParticipants';
import { useToast } from '@/hooks/useToast';

// TODO: 개설자 관리 화면(gonggu/[id]/manage)이 생기면 그 화면으로 이동한다 (지금은 이전 화면)
const goManage = () => (router.canGoBack() ? router.back() : router.replace('/'));

// M13 참여자 입금 확인 (개설자 전용)
export default function ParticipantPaymentScreen() {
  const { id, participationId } = useLocalSearchParams<{ id: string; participationId: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useParticipants(gongguId);
  const confirmPayment = useConfirmPayment(gongguId);
  const { toastMessage, showToast } = useToast();

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="입금 확인"
        errorMessage={
          isError ? getErrorMessage(error, '참여자 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  // 개설자가 아니면 화면과 버튼을 보여 주지 않는다
  if (!data.isOrganizer) return <OrganizerOnlyScreen title="입금 확인" />;

  const participation = data.participants.find((p) => p.id === Number(participationId));
  if (!participation) {
    return (
      <OrganizerOnlyScreen
        title="입금 확인"
        message={{ title: '참여 정보를 찾지 못했어요', body: '참여를 취소했거나 없는 참여자예요.' }}
      />
    );
  }

  const confirm = () =>
    confirmPayment.mutate(participation.id, {
      // 성공하면 목록이 다시 불러와져 상태 배지가 입금확인으로 바뀐다
      onSuccess: () => showToast('입금을 확인했어요'),
    });

  const goReject = () =>
    router.push({
      pathname: '/gonggu/[id]/participants/[participationId]/reject',
      params: { id: gongguId, participationId: participation.id },
    });

  return (
    <PaymentReviewView
      participation={participation}
      confirming={confirmPayment.isPending}
      errorMessage={confirmPayment.isError ? getErrorMessage(confirmPayment.error) : null}
      toastMessage={toastMessage}
      onConfirm={confirm}
      onReject={goReject}
      onGoManage={goManage}
    />
  );
}
