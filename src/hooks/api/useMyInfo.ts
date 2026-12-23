import { useQuery } from '@tanstack/react-query';

import { getMyInfo } from '@/api/auth';

// 내 정보 (이름, 학년·반, 학번)
export const useMyInfo = () => useQuery({ queryKey: ['user', 'me'], queryFn: getMyInfo });
