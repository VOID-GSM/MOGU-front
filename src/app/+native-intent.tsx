import { handleAuthCallback } from '@/stores/authStore';
import { isAuthCallbackLink } from '@/utils/authCallback';

/**
 * 앱으로 들어온 딥링크를 라우터보다 먼저 받는다.
 * 로그인 콜백이면 결과는 authStore 에 넘기고, 일회용 코드가 화면 주소·파라미터에 남지 않게 지운다.
 */
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  if (!isAuthCallbackLink(path)) return path;
  void handleAuthCallback(path);
  // 앱이 이미 켜져 있으면(null) 화면을 옮기지 않는다. 이미 A02 가 떠 있다
  return initial ? '/login/callback' : null;
}
