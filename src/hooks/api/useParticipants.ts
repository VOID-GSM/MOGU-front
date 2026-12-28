import { useQuery } from '@tanstack/react-query';

import { getParticipants } from '@/api/participation';

import { participationKeys } from './participationKeys';

// [개설자] 참여자 목록 (입금 확인·수령 체크 화면)
export const useParticipants = (gongguId: number) =>
  useQuery({
    queryKey: participationKeys.list(gongguId),
    queryFn: () => getParticipants(gongguId),
    enabled: Number.isFinite(gongguId) && gongguId > 0,
  });
