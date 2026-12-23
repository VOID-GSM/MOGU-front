import { isAxiosError } from 'axios';

import type {
  AuthTokens,
  LoginTokenRequest,
  LoginTokenResponse,
  LoginUrlRequest,
  LoginUrlResponse,
  MyInfo,
  SaveAgreementsRequest,
} from '@/types/auth';
import { isAuthTokens } from '@/utils/authStorage';

import authClient from './authClient';
import { mockCheckFirstLogin, mockGetMyInfo, mockSaveAgreements } from './mocks/auth';

// DataGSM 로그인 페이지 주소 받기
export const getLoginUrl = async (body: LoginUrlRequest) => {
  const { data } = await authClient.post<LoginUrlResponse>('/auth/datagsm', body);
  if (typeof data?.url !== 'string' || !/^https?:\/\//i.test(data.url)) {
    throw new Error('로그인 주소를 받지 못했어요.');
  }
  return data.url;
};

// 로그인 콜백으로 받은 코드를 토큰으로 바꾸기
// 코드는 한 번만 쓸 수 있어서 실패해도 다시 보내지 않는다
export const exchangeLoginCode = async (body: LoginTokenRequest) => {
  const { data } = await authClient.post<LoginTokenResponse>('/auth/token', body);
  if (!isAuthTokens(data) || typeof data.isNewUser !== 'boolean') {
    throw new Error('토큰 응답 형식이 올바르지 않아요.');
  }
  return {
    tokens: { accessToken: data.accessToken, refreshToken: data.refreshToken },
    isNewUser: data.isNewUser,
  };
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

// 로그아웃할 때 쓴다. 액세스 토큰이 만료됐으면 한 번 갱신해서 폐기한다
export const revokeSession = async (tokens: AuthTokens) => {
  try {
    await revokeTokens(tokens);
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 401) throw error;
    await revokeTokens(await refreshAuthTokens(tokens.refreshToken));
  }
};

// ── 아래 세 개는 API 가 아직 정해지지 않아 mock 으로 동작한다 ──

/** TODO(API 명세): 첫 로그인인지 구분하는 방법이 정해지면 바꾼다. 로그인 직후 한 번 부른다. */
export const checkFirstLogin = (): Promise<boolean> => mockCheckFirstLogin();

/** TODO(API 명세): 내 정보 조회 API 가 정해지면 client 로 요청한다. */
export const getMyInfo = (): Promise<MyInfo> => mockGetMyInfo();

/** TODO(API 명세): 약관 동의 저장 API 가 정해지면 client 로 body 를 보낸다. */
export const saveAgreements = (body: SaveAgreementsRequest): Promise<void> => mockSaveAgreements();
