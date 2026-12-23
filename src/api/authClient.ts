import { create } from 'axios';

// 로그인·토큰 갱신·로그아웃 전용 axios 인스턴스
// 401 재시도 인터셉터가 없어서 /auth/refresh 가 자기 자신을 다시 부르지 않는다
const authClient = create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default authClient;
