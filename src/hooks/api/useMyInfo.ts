import { useQuery } from '@tanstack/react-query';

import { getMyInfo } from '@/api/user';
import { MY_INFO_KEY } from '@/constants/queryKeys';

// 내 정보 (이름, 학년·반, 학번)
export const useMyInfo = () => useQuery({ queryKey: MY_INFO_KEY, queryFn: getMyInfo });
