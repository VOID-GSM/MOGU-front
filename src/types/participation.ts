/**
 * 참여(공구에 참여한 사람 한 명) 관련 타입
 * - 공구 전체 진행 상태(모집중 → … → 나눔 완료)는 src/types/gonggu.ts 에서 관리하고,
 *   여기서는 "참여자 한 명"의 입금·수령 상태만 다룬다.
 *
 * TODO(API 명세): 백엔드 명세가 나오면 필드 이름·형식을 맞춘다. 지금은 화면 기준으로 정의했다.
 */

/**
 * 참여 상태 흐름
 *
 *   입금대기 ──(입금했어요 신고)──▶ 확인대기 ──(개설자 확인)──▶ 입금확인 ──▶ 수령대기 ──▶ 수령완료
 *      │                            │
 *      │                            └─(개설자 반려)──▶ 반려 ──(수정 후 재신고)──▶ 확인대기
 *      └─(입금 기한까지 신고 없음)──▶ 기한초과 (자동 취소)
 *
 * - 재신고는 별도 상태가 아니라 반려 → 확인대기 전이로 표현한다 (reportCount 로 횟수 구분).
 * - [추측] 입금확인 → 수령대기: 공구 상태가 배송중/도착이 되면 서버가 바꾼다고 가정했다.
 */
export type ParticipationStatus =
  '입금대기' | '확인대기' | '입금확인' | '반려' | '기한초과' | '수령대기' | '수령완료';

// 수령 방법
export type PickupMethod = '대면' | '비대면';

// 개설자가 고르는 반려 사유 (디자인 M14 칩)
export const PAYMENT_REJECT_REASONS = ['입금자명 불일치', '금액 불일치', '입금 내역 없음'] as const;
export type PaymentRejectReason = (typeof PAYMENT_REJECT_REASONS)[number];

// 개설자 입금 계좌
export interface PayoutAccount {
  bankName: string; // 은행
  accountNumber: string; // 계좌번호
  accountHolder: string; // 예금주
}

// 수령 안내 (수령 방법별 1개)
export interface PickupInfo {
  method: PickupMethod;
  place: string; // 대면: 만나는 장소 / 비대면: 보관함 위치
  directions: string | null; // 보관함 찾아가는 길 (선택)
  startAt: string | null; // 대면 수령 시작 시각 (ISO 8601), 비대면은 null
  endAt: string; // 수령 기한 (대면은 종료 시각, ISO 8601)
}

// 내 참여 화면에서 함께 보여 주는 공구 요약
// TODO(API 명세): 공구 상세 응답에 포함될지, 따로 받을지 백엔드와 정하기
export interface ParticipationGongguSummary {
  id: number;
  title: string; // 그릭요거트 10개 나눠요
  category: string; // 식품
  productPrice: number; // 전체 상품가
  shippingFee: number; // 전체 배송비
  targetCount: number; // 목표 인원
  participantCount: number; // 확정 참여 인원
  organizerNotice: string | null; // 개설자 공지 (가장 최근 1개)
  paymentDeadline: string | null; // 공구 입금 마감 (ISO 8601), 모집 마감 전이면 null
}

// 참여 1건
export interface Participation {
  id: number;
  gongguId: number;
  participantName: string; // 참여자 이름
  department: string | null; // 학과
  optionLabel: string; // 선택 옵션 (플레인)
  quantity: number; // 수량
  amount: number; // 입금할 확정 금액
  status: ParticipationStatus;
  paymentDeadline: string; // 입금 기한 (ISO 8601) — 반려 후 재신고도 이 기한까지
  depositorName: string | null; // 신고한 입금자명
  reportedAt: string | null; // 마지막 입금 신고 시각
  reportCount: number; // 입금 신고 횟수 (재신고 구분)
  rejectReason: PaymentRejectReason | null; // 반려 사유
  rejectMessage: string | null; // 개설자가 적은 반려 설명
  pickupMethod: PickupMethod; // 참여자가 고른 수령 방법
  pickedUpAt: string | null; // 수령 완료 시각
}

// 내 참여 상세 (구매자 화면용)
export interface MyParticipationResponse {
  participation: Participation;
  gonggu: ParticipationGongguSummary;
  account: PayoutAccount; // 입금할 개설자 계좌
  pickup: PickupInfo | null; // 내가 고른 수령 방법의 안내 (아직 정해지지 않았으면 null)
}

// 참여자 목록 (개설자 화면용)
export interface ParticipantListResponse {
  isOrganizer: boolean; // 내가 이 공구의 개설자인지 (개설자 전용 화면·버튼 노출 조건)
  gonggu: ParticipationGongguSummary;
  participants: Participation[];
  pickups: PickupInfo[]; // 이 공구의 수령 방법별 안내
}

// ── 요청 바디 ──────────────────────────────

// 입금 신고 / 재신고
export interface ReportPaymentRequest {
  depositorName: string;
}

// 입금 반려
export interface RejectPaymentRequest {
  reason: PaymentRejectReason;
  message: string; // 참여자에게 전달할 설명
}

// 대면 수령 장소·시간 설정
export interface UpdateMeetPickupRequest {
  place: string;
  startAt: string; // ISO 8601
  endAt: string; // ISO 8601
}

// 수령 체크 (개설자 체크리스트 / 참여자 수령 완료)
// [추측] 참여자의 "수령 완료하기"와 개설자 체크리스트는 같은 필드(pickedUpAt)를 바꾼다고 가정했다.
export interface CheckPickupRequest {
  pickedUp: boolean;
}
