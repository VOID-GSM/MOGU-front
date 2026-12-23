/**
 * 아직 정해지지 않은 인증 API 의 mock
 * TODO(API 명세): 첫 로그인 구분·내 정보 조회·약관 동의 저장 API가 정해지면
 * src/api/auth.ts 의 함수를 실제 요청으로 바꾸고 이 파일은 삭제한다.
 */
import type { MyInfo } from '@/types/auth';

// true: 첫 로그인(A03 → A05) / false: 기존 회원(바로 홈) 흐름을 확인할 때 바꾼다
const MOCK_IS_FIRST_LOGIN = true;

const delay = <T>(value: T, ms = 300) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

export const mockCheckFirstLogin = () => delay(MOCK_IS_FIRST_LOGIN);

export const mockGetMyInfo = () =>
  delay<MyInfo>({ name: '김모구', grade: 2, classNumber: 1, studentNumber: '2103' });

export const mockSaveAgreements = () => delay<void>(undefined);
