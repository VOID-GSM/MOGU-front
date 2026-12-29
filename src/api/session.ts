import { isAxiosError } from 'axios';

import type { AuthTokens } from '@/types/auth';
import { readTokens, removeTokens, writeTokens } from '@/utils/authStorage';

import { refreshAuthTokens, revokeTokens } from './auth';

// 요청마다 저장소를 읽지 않도록 메모리에도 들고 있는다
let tokens: AuthTokens | null = null;
// 로그인·로그아웃할 때마다 바뀌는 번호. 이전 로그인의 늦은 응답을 가려내는 데 쓴다
let sessionId = 0;
let refreshing: Promise<void> | null = null;
let onExpired: () => void = () => {};

export const getTokens = () => tokens;
export const getSessionId = () => sessionId;

// refresh 토큰이 거부됐을 때 부를 함수를 등록한다
export const setSessionExpiredHandler = (handler: () => void) => {
  onExpired = handler;
};

const startNewSession = (next: AuthTokens | null) => {
  sessionId += 1;
  refreshing = null;
  tokens = next;
};

// 앱을 켤 때 저장된 토큰을 메모리로 불러온다
export const restoreTokens = async () => {
  const id = sessionId;
  const saved = await readTokens();
  if (id === sessionId) tokens = saved;
  return tokens;
};

// 로그인 성공
export const saveTokens = async (next: AuthTokens) => {
  startNewSession(next);
  await writeTokens(next);
};

// 로그아웃·만료: 메모리에서 먼저 지우고 저장소에서도 지운다
export const clearTokens = async () => {
  startNewSession(null);
  await removeTokens();
};

// 서버가 refresh 토큰을 거부한 응답인지 (네트워크 오류·타임아웃·5xx 는 거부가 아니다)
const isRefreshRejected = (error: unknown) =>
  isAxiosError(error) && [400, 401, 403].includes(error.response?.status ?? 0);

const runRefresh = async () => {
  const id = sessionId;
  if (!tokens) throw new Error('로그인이 필요해요.');
  try {
    const next = await refreshAuthTokens(tokens.refreshToken);
    if (id !== sessionId) {
      // 기다리는 사이 로그아웃했으면 새로 받은 토큰을 쓰지 않고 폐기한다
      revokeTokens(next).catch(() => {});
      throw new Error('로그인 상태가 바뀌었어요.');
    }
    tokens = next;
    // 옛 토큰은 이미 폐기됐으니 저장에 실패해도 메모리의 새 토큰으로 계속 쓴다
    await writeTokens(next).catch(() => {});
  } catch (error) {
    if (id === sessionId && isRefreshRejected(error)) {
      await clearTokens().catch(() => {});
      onExpired();
    }
    throw error;
  }
};

// 토큰 갱신. 동시에 여러 번 불러도 요청은 한 번만 보내고 나머지는 같은 결과를 기다린다
export const refreshSession = () => {
  if (!refreshing) {
    const current = runRefresh().finally(() => {
      if (refreshing === current) refreshing = null;
    });
    refreshing = current;
  }
  return refreshing;
};
