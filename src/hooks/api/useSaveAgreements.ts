import { useMutation } from '@tanstack/react-query';

import { saveAgreements } from '@/api/auth';
import { completeSignUp } from '@/stores/authStore';

// 약관 동의 저장. 성공하면 가입 완료(A05)로 넘어간다
export const useSaveAgreements = () =>
  useMutation({
    mutationFn: saveAgreements,
    onSuccess: completeSignUp,
  });
