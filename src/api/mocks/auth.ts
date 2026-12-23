/**
 * 아직 정해지지 않은 인증 API 의 mock
 * TODO(API 명세): 내 정보 조회·약관 동의 저장 API가 정해지면
 * src/api/auth.ts 의 함수를 실제 요청으로 바꾸고 이 파일은 삭제한다.
 */
import type { MyInfo } from '@/types/auth';

const delay = <T>(value: T, ms = 300) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

export const mockGetMyInfo = () =>
  delay<MyInfo>({ name: '김모구', grade: 2, classNumber: 1, studentNumber: '2103' });

export const mockSaveAgreements = () => delay<void>(undefined);
