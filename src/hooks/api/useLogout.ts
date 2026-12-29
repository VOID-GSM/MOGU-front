import { useMutation } from '@tanstack/react-query';

import { logout } from '@/stores/authStore';

// 로그아웃. 기기의 토큰과 캐시를 지우면 라우트 보호로 A01 로 이동한다
export const useLogout = () => useMutation({ mutationFn: logout });
