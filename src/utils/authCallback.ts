import type { AuthCallbackResult, AuthErrorCode } from '@/types/auth';

const ERROR_CODES: readonly AuthErrorCode[] = [
  'access_denied',
  'invalid_state',
  'account_not_active',
  'login_failed',
];

const LOGIN_FAILED: AuthCallbackResult = { type: 'error', code: 'login_failed' };

// 'a=1&b=2' → Map. URLSearchParams 는 토큰 속 '+' 를 공백으로 바꾸기 때문에 직접 나눈다
const parsePairs = (text: string) => {
  const pairs = new Map<string, string>();
  for (const part of text.split('&')) {
    if (!part) continue;
    const eq = part.indexOf('=');
    const key = eq < 0 ? part : part.slice(0, eq);
    const value = eq < 0 ? '' : part.slice(eq + 1);
    pairs.set(decodeURIComponent(key), decodeURIComponent(value));
  }
  return pairs;
};

// 비어 있거나 공백·제어 문자가 섞인 토큰은 잘못된 값으로 본다
const isToken = (value: string | undefined): value is string =>
  !!value && /^[\x21-\x7e]+$/.test(value);

/**
 * 로그인 콜백 주소를 해석한다.
 * - 성공: {주소}#accessToken=...&refreshToken=...&expiresIn=3600
 * - 실패: {주소}?error=코드
 * 토큰이 빠졌거나 형식이 이상하면 login_failed 로 처리한다.
 */
export const parseAuthCallback = (url: string): AuthCallbackResult => {
  try {
    const hashAt = url.indexOf('#');
    const beforeHash = hashAt < 0 ? url : url.slice(0, hashAt);
    const queryAt = beforeHash.indexOf('?');

    const query = parsePairs(queryAt < 0 ? '' : beforeHash.slice(queryAt + 1));
    const error = query.get('error');
    if (error !== undefined) {
      const code = ERROR_CODES.find((c) => c === error);
      return code ? { type: 'error', code } : LOGIN_FAILED;
    }

    const hash = parsePairs(hashAt < 0 ? '' : url.slice(hashAt + 1));
    const accessToken = hash.get('accessToken');
    const refreshToken = hash.get('refreshToken');
    const expiresIn = hash.get('expiresIn') ?? '';
    if (!isToken(accessToken) || !isToken(refreshToken) || !/^[1-9]\d*$/.test(expiresIn)) {
      return LOGIN_FAILED;
    }
    return {
      type: 'success',
      tokens: { accessToken, refreshToken },
      expiresIn: Number(expiresIn),
    };
  } catch {
    // %ZZ 처럼 해석할 수 없는 값
    return LOGIN_FAILED;
  }
};

// 앱으로 들어온 딥링크가 로그인 콜백인지 확인한다
export const isAuthCallbackLink = (url: string) =>
  /^mogu:\/\/\/?login\/callback\/?(?=[?#]|$)/i.test(url);
