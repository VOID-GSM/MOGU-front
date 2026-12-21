import { useMutation, useQueryClient } from '@tanstack/react-query';

import { checkPickup } from '@/api/participation';

import { participationKeys } from './participationKeys';

interface CheckPickupVariables {
  participationId: number;
  pickedUp: boolean;
}

// 수령 체크 (개설자 체크리스트 / 참여자 '수령 완료하기')
// optimistic update 없이 성공하면 다시 불러온다. 실패 알림은 화면에서 토스트로 처리한다.
export const useCheckPickup = (gongguId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ participationId, pickedUp }: CheckPickupVariables) =>
      checkPickup(participationId, { pickedUp }),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: participationKeys.byGonggu(gongguId) }),
        queryClient.invalidateQueries({ queryKey: ['gonggu', gongguId] }),
      ]),
  });
};
