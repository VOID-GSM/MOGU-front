import { create } from 'axios';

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

// 요청을 보내기 직전에 실행되는 부분
client.interceptors.request.use((config) => {
  // TODO: 로그인 기능을 만들면 여기서 토큰을 붙인다
  // 예: config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 응답을 받은 직후에 실행되는 부분
client.interceptors.response.use(
  // 성공하면 응답을 그대로 돌려준다
  (response) => response,
  // 실패하면 에러를 그대로 넘겨서, 각 훅에서 처리할 수 있게 한다
  (error) => {
    // TODO: 토큰 만료(401) 처리는 로그인 기능을 만들 때 추가한다
    return Promise.reject(error);
  },
);

export default client;