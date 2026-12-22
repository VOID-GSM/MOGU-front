import { useMutation, useQueryClient } from '@tanstack/react-query';

import { rejectPayment } from '@/api/participation';
import type { RejectPaymentRequest } from '@/types/participation';

import { participationKeys } from './participationKeys';

interface RejectPaymentVariables extends RejectPaymentRequest {
  participationId: number;
}

// [개설자] 입금 반려 (사유와 설명을 참여자에게 전달)
export const useRejectPayment = (gongguId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ participationId, ...body }: RejectPaymentVariables) =>
      rejectPayment(participationId, body),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: participationKeys.byGonggu(gongguId) }),
        queryClient.invalidateQueries({ queryKey: ['gonggu', gongguId] }),
      ]),
  });
};
