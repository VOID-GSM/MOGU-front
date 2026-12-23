import { useQuery } from '@tanstack/react-query';

import { getMyInfo } from '@/api/user';

// 내 정보 (이름, 학년·반, 학번)
export const useMyInfo = () => useQuery({ queryKey: ['user', 'me'], queryFn: getMyInfo });
