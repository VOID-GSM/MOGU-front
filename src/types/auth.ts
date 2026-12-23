// 로그인·refresh 로 받는 토큰 쌍
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// POST /auth/datagsm 요청
export interface LoginUrlRequest {
  redirectUri: string; // 로그인이 끝나면 돌아올 주소
  nonceHash: string; // 이 기기에서 만든 nonce 의 SHA-256 해시
}

// POST /auth/datagsm 응답
export interface LoginUrlResponse {
  url: string; // DataGSM 로그인 페이지 주소
}

// POST /auth/token 요청
export interface LoginTokenRequest {
  code: string; // 콜백으로 받은 일회용 코드 (1분 안에 한 번만 쓸 수 있다)
  nonce: string; // 해시하기 전의 nonce 원문
}

// POST /auth/token 응답
export interface LoginTokenResponse extends AuthTokens {
  accessTokenExpiresIn: number;
  isNewUser: boolean; // 첫 로그인이면 true
}

// 로그인 실패 코드 (백엔드가 콜백 주소의 ?error= 로 보낸다)
export type AuthErrorCode =
  'access_denied' | 'invalid_state' | 'account_not_active' | 'login_failed';

// 콜백 주소를 해석한 결과
export type AuthCallbackResult =
  { type: 'success'; code: string } | { type: 'error'; code: AuthErrorCode };

/**
 * 내 정보
 * TODO(API 명세): 내 정보 조회 API가 정해지면 필드 이름을 맞춘다.
 */
export interface MyInfo {
  name: string;
  grade: number; // 학년
  classNumber: number; // 반
  studentNumber: string; // 학번
}

/**
 * 약관 동의 저장 요청
 * TODO(API 명세): 약관 동의 저장 API가 정해지면 필드 이름을 맞춘다.
 */
export interface SaveAgreementsRequest {
  termsOfService: boolean; // 서비스 이용약관
  privacyPolicy: boolean; // 개인정보 처리방침
}
