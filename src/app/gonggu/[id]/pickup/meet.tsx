import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import MeetPickupForm from '@/components/gonggu/MeetPickupForm';
import OrganizerOnlyScreen from '@/components/gonggu/OrganizerOnlyScreen';
import { useParticipants } from '@/hooks/api/useParticipants';
import { useUpdateMeetPickup } from '@/hooks/api/useUpdateMeetPickup';
import type { UpdateMeetPickupRequest } from '@/types/participation';

// M16 대면 수령 장소 설정 (개설자 전용)
export default function MeetPickupScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useParticipants(gongguId);
  const updateMeetPickup = useUpdateMeetPickup(gongguId);

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="대면 수령 설정"
        errorMessage={
          isError ? getErrorMessage(error, '수령 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  if (!data.isOrganizer) return <OrganizerOnlyScreen title="대면 수령 설정" />;

  const submit = (body: UpdateMeetPickupRequest) =>
    updateMeetPickup.mutate(body, {
      // 저장하면 체크리스트로 바꿔 들어간다 (뒤로 가기로 설정 화면에 다시 오지 않게)
      onSuccess: () =>
        router.replace({ pathname: '/gonggu/[id]/pickup/checklist', params: { id: gongguId } }),
    });

  return (
    <MeetPickupForm
      meet={data.pickups.find((x) => x.method === '대면') ?? null}
      locker={data.pickups.find((x) => x.method === '비대면') ?? null}
      submitting={updateMeetPickup.isPending}
      submitError={updateMeetPickup.isError ? getErrorMessage(updateMeetPickup.error) : null}
      onSubmit={submit}
    />
  );
}
