import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import OrganizerOnlyScreen from '@/components/gonggu/OrganizerOnlyScreen';
import PickupChecklistView from '@/components/gonggu/PickupChecklistView';
import { useCheckPickup } from '@/hooks/api/useCheckPickup';
import { useParticipants } from '@/hooks/api/useParticipants';
import { useToast } from '@/hooks/useToast';
import type { Participation } from '@/types/participation';

// M17 참여자 수령 체크리스트 (개설자 전용)
export default function PickupChecklistScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useParticipants(gongguId);
  const checkPickup = useCheckPickup(gongguId);
  const { toastMessage, showToast } = useToast();

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="수령 체크리스트"
        errorMessage={
          isError ? getErrorMessage(error, '참여자 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  if (!data.isOrganizer) return <OrganizerOnlyScreen title="수령 체크리스트" />;

  // 체크·해제를 서버에 저장하고, 목록이 다시 불러와지면 행이 바뀐다
  const toggle = (p: Participation) =>
    checkPickup.mutate(
      { participationId: p.id, pickedUp: p.status !== '수령완료' },
      {
        onError: (e) => showToast(getErrorMessage(e, '수령 체크를 저장하지 못했어요.')),
      },
    );

  return (
    <PickupChecklistView
      participants={data.participants}
      pickups={data.pickups}
      checkingId={checkPickup.isPending ? checkPickup.variables.participationId : null}
      toastMessage={toastMessage}
      onToggle={toggle}
      onEditMeet={() =>
        router.push({ pathname: '/gonggu/[id]/pickup/meet', params: { id: gongguId } })
      }
    />
  );
}
