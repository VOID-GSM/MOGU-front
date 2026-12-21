import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateMeetPickup } from '@/api/participation';
import type { UpdateMeetPickupRequest } from '@/types/participation';

import { participationKeys } from './participationKeys';

// [개설자] 대면 수령 장소·시간 설정
export const useUpdateMeetPickup = (gongguId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateMeetPickupRequest) => updateMeetPickup(gongguId, body),
    // 수령 안내는 내 참여·참여자 목록 응답에 들어 있어서 둘 다 다시 불러온다
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: participationKeys.byGonggu(gongguId) }),
  });
};
