import type { Tone } from '@/constants/tone';
import type { Participation, ParticipationStatus } from '@/types/participation';

// 상태별 배지 색 톤
export const PARTICIPATION_STATUS_TONE: Record<ParticipationStatus, Tone> = {
  입금대기: 'orange',
  확인대기: 'orange',
  입금확인: 'green',
  반려: 'danger',
  기한초과: 'danger',
  수령대기: 'primary',
  수령완료: 'green',
};

// 배지에 보여 줄 글자 (기한초과는 디자인 문구에 맞춘다)
export const PARTICIPATION_STATUS_LABEL: Record<ParticipationStatus, string> = {
  입금대기: '입금대기',
  확인대기: '확인대기',
  입금확인: '입금확인',
  반려: '입금 반려',
  기한초과: '입금 기한 초과',
  수령대기: '수령대기',
  수령완료: '수령완료',
};

// 입금 단계인지 (내 공구 상세에서 입금 섹션 B08 을 보여 줄지)
export const isPaymentStage = (status: ParticipationStatus) =>
  status === '입금대기' || status === '확인대기' || status === '반려' || status === '기한초과';

// 수령 단계인지 (내 공구 상세에서 수령 섹션 B15 를 보여 줄지)
export const isPickupStage = (status: ParticipationStatus) =>
  status === '입금확인' || status === '수령대기' || status === '수령완료';

// 기한이 지났는지
export const isPastDeadline = (iso: string, now: number = Date.now()) =>
  new Date(iso).getTime() <= now;

// 구매자: 입금 신고(또는 반려 후 재신고)를 할 수 있는지
export const canReportPayment = (p: Participation, now: number = Date.now()) =>
  (p.status === '입금대기' || p.status === '반려') && !isPastDeadline(p.paymentDeadline, now);

// 개설자: 입금 확인·반려를 할 수 있는지 (신고가 들어온 건만)
export const canReviewPayment = (p: Participation) => p.status === '확인대기';

// 구매자: 수령 완료를 누를 수 있는지 (상품 도착 후 수령대기 상태에서만)
export const canCompletePickup = (p: Participation) => p.status === '수령대기';

// 개설자: 수령 체크리스트에서 체크할 수 있는지 (입금이 확인된 참여자만)
export const canCheckPickup = (p: Participation) => isPickupStage(p.status);
