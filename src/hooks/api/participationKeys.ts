// 참여 도메인 queryKey 모음
// ['participation', gongguId] 를 invalidate 하면 그 공구의 내 참여·참여자 목록이 모두 다시 불러와진다
export const participationKeys = {
  all: ['participation'] as const,
  byGonggu: (gongguId: number) => ['participation', gongguId] as const,
  mine: (gongguId: number) => ['participation', gongguId, 'me'] as const,
  list: (gongguId: number) => ['participation', gongguId, 'list'] as const,
};
