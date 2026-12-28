import { useMutation, useQueryClient } from '@tanstack/react-query';

import { confirmPayment } from '@/api/participation';

import { participationKeys } from './participationKeys';

// [개설자] 입금 확인
export const useConfirmPayment = (gongguId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (participationId: number) => confirmPayment(participationId),
    // 성공하면 참여자 목록(입금 확인 수)·공구 상세를 다시 불러온다
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: participationKeys.byGonggu(gongguId) }),
        queryClient.invalidateQueries({ queryKey: ['gonggu', gongguId] }),
      ]),
  });
};
