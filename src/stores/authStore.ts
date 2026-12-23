import { useSyncExternalStore } from 'react';

import { exchangeLoginCode, getLoginUrl, revokeSession } from '@/api/auth';
import { queryClient } from '@/api/queryClient';
import {
  clearTokens,
  getTokens,
  restoreTokens,
  saveTokens,
  setSessionExpiredHandler,
} from '@/api/session';
import { getMyInfo } from '@/api/user';
import { MY_INFO_KEY } from '@/constants/queryKeys';
import type { AuthErrorCode, AuthTokens } from '@/types/auth';
import { parseAuthCallback } from '@/utils/authCallback';
import { getAuthRedirectUri, openLoginPage, takeWebCallbackUrl } from '@/utils/authRedirect';
import {
  beginLoginAttempt,
  clearLoginAttempt,
  consumeLoginAttempt,
  readAgreementPending,
  removeAgreementPending,
  writeAgreementPending,
} from '@/utils/authStorage';
import { createLoginNonce, hashLoginNonce } from '@/utils/loginNonce';

/**
 * 로그인 상태
 * - loading: 저장된 토큰 확인 중 (스플래시 유지)
 * - signedOut: 로그인 전 (A01·A02·A04)
 * - needsAgreement: 약관 동의 전 (A03)
 * - welcome: 가입 완료 안내 (A05)
 * - signedIn: 로그인됨
 */
export type AuthStatus = 'loading' | 'signedOut' | 'needsAgreement' | 'welcome' | 'signedIn';

interface AuthState {
  status: AuthStatus;
  connecting: boolean; // DataGSM 로그인 처리 중 (A02)
  errorCode: AuthErrorCode | null; // 마지막 로그인 실패 이유 (A04)
}

const INITIAL_STATE: AuthState = { status: 'loading', connecting: false, errorCode: null };

let state = INITIAL_STATE;
const listeners = new Set<() => void>();

const setState = (patch: Partial<AuthState>) => {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getAuthState = () => state;

export const useAuthState = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL_STATE,
  );

// 진행 중인 로그인의 번호. 취소하거나 새로 시작하면 바뀌어 이전 결과를 버린다
let loginId = 0;
let processing: { id: number; done: Promise<void> } | null = null;

const failLogin = (errorCode: AuthErrorCode) => setState({ connecting: false, errorCode });

const signOutLocally = async () => {
  loginId += 1;
  queryClient.clear();
  setState({ status: 'signedOut', connecting: false, errorCode: null });
  // 하나가 실패해도 나머지는 지운다
  await Promise.allSettled([clearTokens(), removeAgreementPending(), clearLoginAttempt()]);
};

const processCallback = async (url: string) => {
  const id = loginId;
  // 이 기기에서 시작한 로그인이 아니거나 이미 처리한 결과면 무시한다
  const nonce = await consumeLoginAttempt().catch(() => null);
  if (id !== loginId) return;
  if (!nonce) {
    setState({ connecting: false });
    return;
  }

  const result = parseAuthCallback(url);
  if (result.type === 'error') {
    failLogin(result.code);
    return;
  }

  setState({ connecting: true, errorCode: null });
  let tokens: AuthTokens | null = null;
  // 쓰지 않게 된 토큰은 서버에서 폐기한다
  const discardTokens = () => {
    if (tokens) void revokeSession(tokens).catch(() => {});
  };
  try {
    tokens = await exchangeLoginCode({ code: result.code, nonce });
    if (id !== loginId) return discardTokens();
    queryClient.clear(); // 이전 계정의 데이터가 남지 않게 한다
    // 확인하기 전에 앱이 꺼져도 약관 화면을 건너뛰지 않게 '동의 전'으로 먼저 적어 둔다
    await writeAgreementPending();
    if (id !== loginId) return discardTokens();
    await saveTokens(tokens);
    if (id !== loginId) return discardTokens();
    const info = await getMyInfo();
    if (id !== loginId) return discardTokens();
    if (info.termsAgreed) await removeAgreementPending();
    if (id !== loginId) return discardTokens();
    queryClient.setQueryData(MY_INFO_KEY, info); // A03 에서 다시 불러오지 않게 한다
    setState({ status: info.termsAgreed ? 'signedIn' : 'needsAgreement', connecting: false });
  } catch {
    discardTokens();
    if (id !== loginId) return;
    await clearTokens().catch(() => {});
    failLogin('login_failed');
  }
};

/**
 * 로그인 결과 처리. 인증 창 결과와 딥링크가 모두 여기로 들어온다.
 * 처리 중이면 같은 작업을 기다리고, 끝난 뒤 다시 들어온 결과는 로그인 시도 표시가 없어 무시된다.
 */
export const handleAuthCallback = (url: string) => {
  if (processing?.id === loginId) return processing.done;
  // 앱이 콜백 주소로 새로 켜졌으면 바로 A02 를 보여 준다
  if (state.status === 'loading') setState({ connecting: true });
  const current = {
    id: loginId,
    done: processCallback(url).finally(() => {
      if (processing === current) processing = null;
    }),
  };
  processing = current;
  return current.done;
};

// DataGSM 로그인 시작
export const startLogin = async () => {
  if (state.connecting) return;
  loginId += 1;
  const id = loginId;
  setState({ connecting: true, errorCode: null });
  try {
    const nonce = await createLoginNonce();
    const nonceHash = await hashLoginNonce(nonce);
    const url = await getLoginUrl({ redirectUri: getAuthRedirectUri(), nonceHash });
    if (id !== loginId) return;
    await beginLoginAttempt(nonce);
    if (id !== loginId) {
      await clearLoginAttempt();
      return;
    }
    const callbackUrl = await openLoginPage(url);
    if (callbackUrl) {
      await handleAuthCallback(callbackUrl);
      return;
    }
    // 창이 닫혔다. 딥링크로 결과가 들어와 처리 중이면 기다린다
    if (processing?.id === id) await processing.done;
    if (id !== loginId || !state.connecting) return;
    await cancelLogin();
  } catch {
    if (id !== loginId) return;
    await clearLoginAttempt().catch(() => {});
    failLogin('login_failed');
  }
};

// 로그인 취소 → A01
export const cancelLogin = async () => {
  loginId += 1;
  setState({ connecting: false, errorCode: null });
  // 토큰을 저장하던 중이었으면 함께 지운다
  await Promise.allSettled([clearLoginAttempt(), clearTokens()]);
};

// 약관 동의까지 저장한 뒤 → A05
export const completeSignUp = async () => {
  await removeAgreementPending();
  setState({ status: 'welcome' });
};

// A03 에서 이미 동의한 계정으로 확인되면 → 홈 (다른 기기에서 동의했거나, 확인 전에 앱이 꺼진 경우)
export const skipAgreement = async () => {
  const id = loginId;
  await removeAgreementPending();
  if (id === loginId && state.status === 'needsAgreement') setState({ status: 'signedIn' });
};

// A05 '홈으로 가기'
export const enterHome = () => setState({ status: 'signedIn' });

// 로그아웃. 서버 호출이 실패해도 기기의 토큰과 캐시는 지운다
export const logout = async () => {
  const tokens = getTokens();
  await signOutLocally();
  if (tokens) await revokeSession(tokens).catch(() => {});
};

const restore = async () => {
  // 웹에서 콜백 주소로 열렸으면 로그인 결과부터 처리한다
  const callbackUrl = takeWebCallbackUrl();
  if (callbackUrl) void handleAuthCallback(callbackUrl);
  try {
    const tokens = await restoreTokens();
    const isPending = tokens ? await readAgreementPending() : false;
    if (state.status !== 'loading') return;
    // 콜백 주소로 켜져서 로그인을 처리하는 중이면 A02 를 보여 준다
    if (state.connecting) {
      setState({ status: 'signedOut' });
      return;
    }
    setState({ status: !tokens ? 'signedOut' : isPending ? 'needsAgreement' : 'signedIn' });
  } catch {
    // 저장소를 읽지 못하면 로그인부터 다시 한다
    if (state.status === 'loading') setState({ status: 'signedOut' });
  }
};

// 앱을 켤 때 한 번만 저장된 로그인을 확인한다
let restoring: Promise<void> | null = null;
export const restoreLogin = () => {
  restoring ??= restore();
  return restoring;
};

setSessionExpiredHandler(() => void signOutLocally());
