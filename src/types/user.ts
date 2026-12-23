// GET /users/me 응답
export interface MyInfo {
  id: number;
  email: string;
  name: string;
  // 아래 네 값은 교사 계정이면 null 이다
  grade: number | null; // 학년
  classNum: number | null; // 반
  number: number | null; // 번호
  studentNumber: number | null; // 학번
  termsAgreed: boolean; // 필수 약관에 동의했는지
}

// POST /users/me/terms-agreement 요청 (둘 중 하나라도 false 면 400)
export interface SaveAgreementsRequest {
  termsOfService: boolean; // 서비스 이용약관
  privacyPolicy: boolean; // 개인정보 처리방침
}
