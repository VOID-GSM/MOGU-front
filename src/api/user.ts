import type { MyInfo, SaveAgreementsRequest } from '@/types/user';

import client from './client';

// 내 정보 조회
export const getMyInfo = async () => {
  const { data } = await client.get<MyInfo>('/users/me');
  // 약관 동의 여부로 화면을 나누기 때문에 값이 없으면 실패로 본다
  if (typeof data?.termsAgreed !== 'boolean') throw new Error('내 정보를 불러오지 못했어요.');
  return data;
};

// 약관 동의 저장 (여러 번 보내도 처음 동의한 시각이 유지된다)
export const saveAgreements = async (body: SaveAgreementsRequest) => {
  await client.post('/users/me/terms-agreement', body);
};
