import { QueryClient } from '@tanstack/react-query';

// 서버 데이터를 저장(캐시)하고 관리하는 React Query 본체
// 컴포넌트 밖에서 한 번만 만들어야 화면이 다시 그려져도 저장된 데이터가 사라지지 않는다
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // 요청이 실패하면 1번만 다시 시도한다
      staleTime: 1000 * 60, // 받아 온 데이터는 1분 동안 새것으로 보고 다시 요청하지 않는다
    },
  },
});
