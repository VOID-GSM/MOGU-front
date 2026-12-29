import type { AuthTokens } from '@/types/auth';

import { secureStorage } from './secureStorage';

const TOKENS_KEY = 'mogu.auth.tokens';
const ATTEMPT_KEY = 'mogu.auth.attempt';
const AGREEMENT_KEY = 'mogu.auth.agreementPending';

// 로그인을 시작하고 이 시간이 지나면 돌아온 결과를 받지 않는다
const ATTEMPT_MAX_AGE = 10 * 60 * 1000;

// 저장·삭제가 겹쳐도 부른 순서대로 끝나게 한다 (로그아웃 뒤에 옛 토큰이 다시 저장되는 것을 막는다)
let queue: Promise<unknown> = Promise.resolve();
const enqueue = <T>(task: () => Promise<T>): Promise<T> => {
  const next = queue.then(task, task);
  queue = next.catch(() => undefined);
  return next;
};

export const isAuthTokens = (value: unknown): value is AuthTokens => {
  const v = value as Partial<AuthTokens> | null | undefined;
  return (
    typeof v?.accessToken === 'string' &&
    !!v.accessToken &&
    typeof v.refreshToken === 'string' &&
    !!v.refreshToken
  );
};

// ── 토큰 ── 두 토큰이 따로 바뀌지 않게 한 번에 저장한다
export const readTokens = () =>
  enqueue(async (): Promise<AuthTokens | null> => {
    const raw = await secureStorage.getItem(TOKENS_KEY);
    if (!raw) return null;
    try {
      const value: unknown = JSON.parse(raw);
      return isAuthTokens(value) ? value : null;
    } catch {
      return null;
    }
  });

export const writeTokens = ({ accessToken, refreshToken }: AuthTokens) =>
  enqueue(() => secureStorage.setItem(TOKENS_KEY, JSON.stringify({ accessToken, refreshToken })));

export const removeTokens = () => enqueue(() => secureStorage.removeItem(TOKENS_KEY));

// ── 로그인 시도 ── 이 기기에서 시작한 로그인인지 확인하는 nonce 원문과 시작 시각
export const beginLoginAttempt = (nonce: string) =>
  enqueue(() =>
    secureStorage.setItem(ATTEMPT_KEY, JSON.stringify({ nonce, startedAt: Date.now() })),
  );

export const clearLoginAttempt = () => enqueue(() => secureStorage.removeItem(ATTEMPT_KEY));

// nonce 를 꺼내면서 지운다. 같은 결과가 다시 들어오거나 시간이 지났으면 null 이 된다
export const consumeLoginAttempt = () =>
  enqueue(async (): Promise<string | null> => {
    const raw = await secureStorage.getItem(ATTEMPT_KEY);
    await secureStorage.removeItem(ATTEMPT_KEY);
    if (!raw) return null;
    try {
      const attempt = JSON.parse(raw) as { nonce?: unknown; startedAt?: unknown } | null;
      if (typeof attempt?.nonce !== 'string' || !attempt.nonce) return null;
      const age = Date.now() - Number(attempt.startedAt);
      return age >= 0 && age <= ATTEMPT_MAX_AGE ? attempt.nonce : null;
    } catch {
      return null;
    }
  });

// ── 약관 동의 대기 ── 동의 전에 앱을 껐다 켜도 A03 부터 이어 간다
export const readAgreementPending = () =>
  enqueue(async () => (await secureStorage.getItem(AGREEMENT_KEY)) === '1');

export const writeAgreementPending = () => enqueue(() => secureStorage.setItem(AGREEMENT_KEY, '1'));

export const removeAgreementPending = () => enqueue(() => secureStorage.removeItem(AGREEMENT_KEY));
