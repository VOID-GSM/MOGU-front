import { useEffect, useState } from 'react';

/**
 * 기한(ISO)까지 남은 시간(ms)을 1초마다 갱신해서 돌려준다.
 * 기한이 지나면 0 에서 멈추고 expired 가 true 가 된다.
 */
export function useCountdown(deadline: string) {
  const target = new Date(deadline).getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    // 이미 지났으면 타이머를 돌리지 않는다
    if (target <= Date.now()) return;
    const id = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= target) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  const remainingMs = Math.max(0, target - now);
  return { remainingMs, expired: remainingMs === 0 };
}
