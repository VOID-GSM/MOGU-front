import { create, isAxiosError, type InternalAxiosRequestConfig } from 'axios';

import { getSessionId, getTokens, refreshSession } from './session';

// 인터셉터가 요청에 적어 두는 정보
interface AuthRequestConfig extends InternalAxiosRequestConfig {
  authToken?: string; // 이 요청에 붙인 액세스 토큰
  authSessionId?: number; // 어느 로그인에서 보낸 요청인지
  authRetried?: boolean; // 이미 한 번 다시 보냈는지
}

// 모든 API 요청에 공통으로 쓰는 axios 인스턴스
// 화면이나 컴포넌트에서 axios를 직접 쓰지 말고, 이 client를 불러서 쓴다
const client = create({
  // 백엔드 서버 주소: .env 파일의 EXPO_PUBLIC_API_URL 값을 쓴다
  // (주소를 코드에 직접 쓰지 않아야 개발 서버/실제 서버를 쉽게 바꿀 수 있다)
  baseURL: process.env.EXPO_PUBLIC_API_URL,

  // 10초 안에 응답이 없으면 요청을 실패로 처리한다
  timeout: 10000,

  // 요청을 보낼 때 JSON 형식으로 보낸다
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청을 보내기 직전에 실행되는 부분: 로그인했으면 액세스 토큰을 붙인다
client.interceptors.request.use((config: AuthRequestConfig) => {
  const accessToken = getTokens()?.accessToken;
  config.authToken = accessToken;
  config.authSessionId = getSessionId();
  if (accessToken) config.headers.set('Authorization', `Bearer ${accessToken}`);
  return config;
});

// 응답을 받은 직후에 실행되는 부분
client.interceptors.response.use(
  // 성공하면 응답을 그대로 돌려준다
  (response) => response,
  // 401(토큰 만료)이면 토큰을 갱신하고 원래 요청을 한 번만 다시 보낸다
  // 나머지 실패는 그대로 넘겨서, 각 훅에서 처리할 수 있게 한다
  async (error: unknown) => {
    if (!isAxiosError(error) || error.response?.status !== 401) throw error;

    const config = error.config as AuthRequestConfig | undefined;
    const isSameSession = () => config?.authSessionId === getSessionId();
    if (!config?.authToken || config.authRetried || !isSameSession()) throw error;

    // 다른 요청이 이미 토큰을 갱신했으면 바로 다시 보낸다
    if (config.authToken === getTokens()?.accessToken) {
      try {
        await refreshSession();
      } catch {
        throw error;
      }
      // 기다리는 사이 로그아웃했거나 다른 계정으로 로그인했으면 다시 보내지 않는다
      if (!isSameSession()) throw error;
    }
    config.authRetried = true;
    return client(config);
  },
);

export default client;
