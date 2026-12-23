import type { AuthErrorCode } from '@/types/auth';

// 로그인이 끝나면 백엔드가 돌려보내는 앱 주소 (app.json 의 scheme 에 mogu 가 있어야 한다)
export const AUTH_REDIRECT_URI = 'mogu://login/callback';

// 실패 코드별 안내 문구 (A04)
export const AUTH_ERROR_MESSAGE: Record<AuthErrorCode, string> = {
  access_denied: '로그인을 취소했어요',
  invalid_state: '로그인 시간이 지났어요. 다시 시도해 주세요',
  account_not_active: '사용할 수 없는 계정이에요. DataGSM 계정 상태를 확인해 주세요',
  login_failed: 'DataGSM 로그인을 취소했거나\n연결이 잠시 끊겼어요.',
};
