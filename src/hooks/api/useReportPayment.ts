import { useMutation, useQueryClient } from '@tanstack/react-query';

import { reportPayment } from '@/api/participation';
import type { ReportPaymentRequest } from '@/types/participation';

import { participationKeys } from './participationKeys';

interface ReportPaymentVariables extends ReportPaymentRequest {
  participationId: number;
}

// 입금 신고 / 반려 후 재신고
export const useReportPayment = (gongguId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ participationId, ...body }: ReportPaymentVariables) =>
      reportPayment(participationId, body),
    // 성공하면 내 참여(확인대기로 바뀜)·참여자 목록·공구 상세를 다시 불러온다
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: participationKeys.byGonggu(gongguId) }),
        queryClient.invalidateQueries({ queryKey: ['gonggu', gongguId] }),
      ]),
  });
};
