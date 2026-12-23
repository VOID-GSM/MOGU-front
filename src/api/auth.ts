import type { AuthTokens, LoginUrlResponse, MyInfo, SaveAgreementsRequest } from '@/types/auth';
import { isAuthTokens } from '@/utils/authStorage';

import authClient from './authClient';
import { mockCheckFirstLogin, mockGetMyInfo, mockSaveAgreements } from './mocks/auth';

// DataGSM 로그인 페이지 주소 받기
export const getLoginUrl = async () => {
  const { data } = await authClient.post<LoginUrlResponse>('/auth/datagsm');
  if (typeof data?.url !== 'string' || !/^https?:\/\//i.test(data.url)) {
    throw new Error('로그인 주소를 받지 못했어요.');
  }
  return data.url;
};

// 새 토큰 쌍 받기 (보낸 리프레시 토큰은 바로 폐기된다)
export const refreshAuthTokens = async (refreshToken: string): Promise<AuthTokens> => {
  const { data } = await authClient.post<unknown>('/auth/refresh', { refreshToken });
  if (!isAuthTokens(data)) throw new Error('토큰 응답 형식이 올바르지 않아요.');
  return { accessToken: data.accessToken, refreshToken: data.refreshToken };
};

// 서버에서 로그아웃 (리프레시 토큰 폐기)
export const revokeTokens = async ({ accessToken, refreshToken }: AuthTokens) => {
  await authClient.post(
    '/auth/logout',
    { refreshToken },
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );
};

// ── 아래 세 개는 API 가 아직 정해지지 않아 mock 으로 동작한다 ──

/** TODO(API 명세): 첫 로그인인지 구분하는 방법이 정해지면 바꾼다. 로그인 직후 한 번 부른다. */
export const checkFirstLogin = (): Promise<boolean> => mockCheckFirstLogin();

/** TODO(API 명세): 내 정보 조회 API 가 정해지면 client 로 요청한다. */
export const getMyInfo = (): Promise<MyInfo> => mockGetMyInfo();

/** TODO(API 명세): 약관 동의 저장 API 가 정해지면 client 로 body 를 보낸다. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const saveAgreements = (body: SaveAgreementsRequest): Promise<void> => mockSaveAgreements();
