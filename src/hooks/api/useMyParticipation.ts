import { useQuery } from '@tanstack/react-query';

import { getMyParticipation } from '@/api/participation';

import { participationKeys } from './participationKeys';

// 내 참여 상세 (입금 상태·금액·기한·계좌·수령 안내)
export const useMyParticipation = (gongguId: number) =>
  useQuery({
    queryKey: participationKeys.mine(gongguId),
    queryFn: () => getMyParticipation(gongguId),
    enabled: Number.isFinite(gongguId) && gongguId > 0, // 올바른 id 일 때만 요청
  });
