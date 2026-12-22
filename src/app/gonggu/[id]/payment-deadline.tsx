import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import PaymentDeadlineView from '@/components/gonggu/PaymentDeadlineView';
import { useMyParticipation } from '@/hooks/api/useMyParticipation';
import { useParticipants } from '@/hooks/api/useParticipants';

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

/**
 * M15 입금 마감 안내
 * - 참여자(기본): 내 참여의 입금 기한  → /gonggu/1/payment-deadline
 * - 개설자: 공구 입금 마감            → /gonggu/11/payment-deadline?role=organizer
 */
export default function PaymentDeadlineScreen() {
  const { id, role } = useLocalSearchParams<{ id: string; role?: string }>();
  const gongguId = Number(id);
  const isOrganizerView = role === 'organizer';

  // 보는 사람에 맞는 쿼리 하나만 요청한다
  const mine = useMyParticipation(isOrganizerView ? 0 : gongguId);
  const list = useParticipants(isOrganizerView ? gongguId : 0);
  const query = isOrganizerView ? list : mine;

  if (query.isPending || query.isError) {
    return (
      <QueryStateScreen
        title="입금 마감 안내"
        errorMessage={query.isError ? getErrorMessage(query.error) : undefined}
        onRetry={query.refetch}
      />
    );
  }

  const deadline = isOrganizerView
    ? (list.data?.gonggu.paymentDeadline ?? null)
    : (mine.data?.participation.paymentDeadline ?? null);

  return <PaymentDeadlineView deadline={deadline} onConfirm={goBack} />;
}
