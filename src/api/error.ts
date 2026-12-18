import { isAxiosError } from 'axios';

/**
 * 에러를 화면에 보여 줄 한국어 문구로 바꾼다.
 * TODO(API 명세): 서버 에러 응답 형식이 정해지면 message 필드 이름을 맞춘다.
 */
export const getErrorMessage = (error: unknown, fallback = '요청을 처리하지 못했어요.') => {
  if (isAxiosError<{ message?: string }>(error)) {
    if (!error.response) return '네트워크 연결을 확인해 주세요.';
    return error.response.data?.message ?? fallback;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
};
