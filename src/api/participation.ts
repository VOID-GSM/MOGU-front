/**
 * 참여·입금·수령 API 함수
 *
 * TODO(API 명세): 백엔드 명세가 없어 엔드포인트를 확정하지 않았다.
 * - 아래 ENDPOINTS 는 자리만 잡아 둔 **임시 경로**다. 명세가 나오면 경로·메서드·바디를 맞춘다.
 * - 그 전까지는 USE_PARTICIPATION_MOCK = true 라서 실제 요청을 보내지 않고 mock 응답을 쓴다.
 */
import type {
  CheckPickupRequest,
  MyParticipationResponse,
  ParticipantListResponse,
  Participation,
  PickupInfo,
  RejectPaymentRequest,
  ReportPaymentRequest,
  UpdateMeetPickupRequest,
} from '@/types/participation';

import client from './client';
import {
  mockCheckPickup,
  mockConfirmPayment,
  mockGetMyParticipation,
  mockGetParticipants,
  mockRejectPayment,
  mockReportPayment,
  mockUpdateMeetPickup,
} from './mocks/participation';

// TODO(API 명세): 백엔드 연동 시 false 로 바꾼다
export const USE_PARTICIPATION_MOCK = true;

// TODO(API 명세): 임시 경로 — 확정 아님
const ENDPOINTS = {
  myParticipation: (gongguId: number) => `/gonggu/${gongguId}/participations/me`,
  reportPayment: (participationId: number) => `/participations/${participationId}/payment-report`,
  participants: (gongguId: number) => `/gonggu/${gongguId}/participations`,
  confirmPayment: (participationId: number) => `/participations/${participationId}/payment-confirm`,
  rejectPayment: (participationId: number) => `/participations/${participationId}/payment-reject`,
  meetPickup: (gongguId: number) => `/gonggu/${gongguId}/pickup/meet`,
  checkPickup: (participationId: number) => `/participations/${participationId}/pickup`,
};

// 내 참여 상세 (입금 정보·계좌·수령 안내 포함)
export const getMyParticipation = async (gongguId: number) => {
  if (USE_PARTICIPATION_MOCK) return mockGetMyParticipation(gongguId);
  const { data } = await client.get<MyParticipationResponse>(ENDPOINTS.myParticipation(gongguId));
  return data;
};

// 입금 신고 / 반려 후 재신고 → 상태가 확인대기로 바뀐다
export const reportPayment = async (participationId: number, body: ReportPaymentRequest) => {
  if (USE_PARTICIPATION_MOCK) return mockReportPayment(participationId, body);
  const { data } = await client.post<Participation>(ENDPOINTS.reportPayment(participationId), body);
  return data;
};

// [개설자] 참여자 목록 (입금·수령 상태 포함)
export const getParticipants = async (gongguId: number) => {
  if (USE_PARTICIPATION_MOCK) return mockGetParticipants(gongguId);
  const { data } = await client.get<ParticipantListResponse>(ENDPOINTS.participants(gongguId));
  return data;
};

// [개설자] 입금 확인 → 상태가 입금확인으로 바뀐다
export const confirmPayment = async (participationId: number) => {
  if (USE_PARTICIPATION_MOCK) return mockConfirmPayment(participationId);
  const { data } = await client.post<Participation>(ENDPOINTS.confirmPayment(participationId));
  return data;
};

// [개설자] 입금 반려 (사유 전달) → 상태가 반려로 바뀐다
export const rejectPayment = async (participationId: number, body: RejectPaymentRequest) => {
  if (USE_PARTICIPATION_MOCK) return mockRejectPayment(participationId, body);
  const { data } = await client.post<Participation>(ENDPOINTS.rejectPayment(participationId), body);
  return data;
};

// [개설자] 대면 수령 장소·시간 설정 (저장하면 참여자 수령 안내가 바뀐다)
export const updateMeetPickup = async (gongguId: number, body: UpdateMeetPickupRequest) => {
  if (USE_PARTICIPATION_MOCK) return mockUpdateMeetPickup(gongguId, body);
  const { data } = await client.put<PickupInfo>(ENDPOINTS.meetPickup(gongguId), body);
  return data;
};

// 수령 체크 (개설자 체크리스트 체크·해제 / 참여자 '수령 완료하기') → 수령완료 ↔ 수령대기
export const checkPickup = async (participationId: number, body: CheckPickupRequest) => {
  if (USE_PARTICIPATION_MOCK) return mockCheckPickup(participationId, body);
  const { data } = await client.patch<Participation>(ENDPOINTS.checkPickup(participationId), body);
  return data;
};
