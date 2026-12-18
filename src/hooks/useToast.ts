import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * 토스트 메시지를 잠깐(기본 2초) 보여 준다.
 * const { toastMessage, showToast } = useToast();
 * <Screen overlay={<Toast message={toastMessage} />}>
 */
export function useToast(duration = 2000) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (message: string) => {
      if (timer.current) clearTimeout(timer.current);
      setToastMessage(message);
      timer.current = setTimeout(() => setToastMessage(null), duration);
    },
    [duration],
  );

  // 화면을 떠나면 타이머 정리
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return { toastMessage, showToast };
}
