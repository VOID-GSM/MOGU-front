/**
 * 참여·입금·수령 mock 서버
 * TODO(API 명세): 백엔드 API가 준비되면 src/api/participation.ts 의 USE_PARTICIPATION_MOCK 을 false 로 바꾸고
 * 이 파일은 삭제한다. 화면 확인용 임시 데이터다.
 *
 * - 메모리에 상태를 들고 있어서, 신고·확인·반려 후 다시 조회하면 바뀐 상태가 돌아온다 (앱을 다시 켜면 초기화).
 * - 구매자 시나리오: 공구 1(입금대기) 2(반려) 3(기한초과) 4(수령대기)
 * - 개설자 시나리오: 공구 11(입금 확인 단계) 12(수령 단계)
 */
import type {
  CheckPickupRequest,
  MyParticipationResponse,
  ParticipantListResponse,
  Participation,
  ParticipationGongguSummary,
  PayoutAccount,
  PickupInfo,
  RejectPaymentRequest,
  ReportPaymentRequest,
  UpdateMeetPickupRequest,
} from '@/types/participation';
import { canCheckPickup } from '@/utils/participation';

const HOUR = 60 * 60 * 1000;
const inHours = (h: number) => new Date(Date.now() + h * HOUR).toISOString();

// 실제 서버처럼 약간 기다렸다가 응답한다 (저장소 객체를 그대로 넘기지 않게 JSON 으로 복사)
const delay = <T>(value: T, ms = 300) =>
  new Promise<T>((resolve) =>
    setTimeout(() => resolve(JSON.parse(JSON.stringify(value)) as T), ms),
  );

// mock 에서 "나"로 쓰는 사용자 이름 (TODO: 로그인 기능이 생기면 내 정보 API 사용)
export const MOCK_MY_NAME = '이모구';

const defaultAccount: PayoutAccount = {
  bankName: '모구은행',
  accountNumber: '123-456-789012',
  accountHolder: '김모구',
};

const gonggus: Record<number, ParticipationGongguSummary> = {
  1: {
    id: 1,
    title: '그릭요거트 10개 나눠요',
    category: '식품',
    productPrice: 57000,
    shippingFee: 3000,
    targetCount: 10,
    participantCount: 10,
    organizerNotice: '입금 후 앱에서 ‘입금했어요’를 눌러 주세요.',
    paymentDeadline: inHours(5.7),
  },
  2: {
    id: 2,
    title: '3포트 멀티 충전기 공구',
    category: '디지털',
    productPrice: 117000,
    shippingFee: 3000,
    targetCount: 10,
    participantCount: 10,
    organizerNotice: '입금자명을 앱에 신고한 이름과 똑같이 적어 주세요.',
    paymentDeadline: inHours(20),
  },
  3: {
    id: 3,
    title: '친환경 세제 리필 6개',
    category: '생활용품',
    productPrice: 24000,
    shippingFee: 3000,
    targetCount: 6,
    participantCount: 6,
    organizerNotice: null,
    paymentDeadline: inHours(-2),
  },
  4: {
    id: 4,
    title: '무향 세제 리필 6개',
    category: '생활용품',
    productPrice: 84000,
    shippingFee: 3000,
    targetCount: 6,
    participantCount: 6,
    organizerNotice: '학생회관 1층 B-02에서 오늘 수령하세요.',
    paymentDeadline: inHours(-48),
  },
};

const pickups: Record<number, PickupInfo[]> = {
  1: [
    {
      method: '비대면',
      place: '학생회관 1층 냉장 보관함 A-03',
      directions: null,
      startAt: null,
      endAt: inHours(72),
    },
  ],
  2: [],
  3: [],
  4: [
    {
      method: '비대면',
      place: '학생회관 1층 보관함 B-02',
      directions: '학생회관 정문 → 1층 오른쪽 복도 → B-02',
      startAt: null,
      endAt: inHours(30),
    },
  ],
};

// 내 참여 (구매자 시나리오)
const myParticipations: Participation[] = [
  {
    id: 101,
    gongguId: 1,
    participantName: MOCK_MY_NAME,
    department: '경영학과',
    optionLabel: '플레인',
    quantity: 1,
    amount: 6000,
    status: '입금대기',
    paymentDeadline: inHours(5.7),
    depositorName: null,
    reportedAt: null,
    reportCount: 0,
    rejectReason: null,
    rejectMessage: null,
    pickupMethod: '비대면',
    pickedUpAt: null,
  },
  {
    id: 102,
    gongguId: 2,
    participantName: MOCK_MY_NAME,
    department: '경영학과',
    optionLabel: '블랙',
    quantity: 1,
    amount: 12000,
    status: '반려',
    paymentDeadline: inHours(20),
    depositorName: '이모구',
    reportedAt: inHours(-3),
    reportCount: 1,
    rejectReason: '입금자명 불일치',
    rejectMessage:
      '신고된 입금자명으로 계좌 내역을 찾지 못했어요. 입금자명을 확인한 뒤 다시 신고해 주세요.',
    pickupMethod: '대면',
    pickedUpAt: null,
  },
  {
    id: 103,
    gongguId: 3,
    participantName: MOCK_MY_NAME,
    department: '경영학과',
    optionLabel: '라벤더향',
    quantity: 1,
    amount: 4500,
    status: '입금대기',
    paymentDeadline: inHours(-2), // 이미 지남 → 조회 시 기한초과로 바뀐다
    depositorName: null,
    reportedAt: null,
    reportCount: 0,
    rejectReason: null,
    rejectMessage: null,
    pickupMethod: '비대면',
    pickedUpAt: null,
  },
  {
    id: 104,
    gongguId: 4,
    participantName: MOCK_MY_NAME,
    department: '경영학과',
    optionLabel: '무향',
    quantity: 1,
    amount: 14500,
    status: '수령대기',
    paymentDeadline: inHours(-48),
    depositorName: '이모구',
    reportedAt: inHours(-50),
    reportCount: 1,
    rejectReason: null,
    rejectMessage: null,
    pickupMethod: '비대면',
    pickedUpAt: null,
  },
];

// 모든 참여 (구매자 + 이후 개설자 시나리오가 함께 쓴다)
export const participationStore: Participation[] = [...myParticipations];

// 서버가 하는 일 흉내: 입금 기한이 지났는데 신고가 없으면 자동 취소(기한초과)
const applyAutoExpire = (p: Participation) => {
  if (
    (p.status === '입금대기' || p.status === '반려') &&
    Date.parse(p.paymentDeadline) <= Date.now()
  ) {
    p.status = '기한초과';
  }
};

const notFound = () => Promise.reject(new Error('참여 정보를 찾지 못했어요.'));

export const mockGetMyParticipation = (gongguId: number) => {
  const participation = participationStore.find(
    (p) => p.gongguId === gongguId && p.participantName === MOCK_MY_NAME,
  );
  const gonggu = gonggus[gongguId];
  if (!participation || !gonggu) return notFound();
  applyAutoExpire(participation);
  const response: MyParticipationResponse = {
    participation,
    gonggu,
    account: defaultAccount,
    pickup: (pickups[gongguId] ?? []).find((x) => x.method === participation.pickupMethod) ?? null,
  };
  return delay(response);
};

export const mockReportPayment = (participationId: number, body: ReportPaymentRequest) => {
  const p = participationStore.find((x) => x.id === participationId);
  if (!p) return notFound();
  applyAutoExpire(p);
  if (p.status !== '입금대기' && p.status !== '반려') {
    return Promise.reject(new Error('지금은 입금 신고를 할 수 없어요.'));
  }
  p.status = '확인대기';
  p.depositorName = body.depositorName;
  p.reportedAt = new Date().toISOString();
  p.reportCount += 1;
  return delay(p);
};

// ── 개설자 시나리오 ──────────────────────────────
// 공구 11: 입금 확인 단계 / 공구 12: 수령 단계 (둘 다 '내'가 개설자)

const ORGANIZED_GONGGU_IDS = [11, 12];

gonggus[11] = {
  id: 11,
  title: '그릭요거트 10개 나눠요',
  category: '식품',
  productPrice: 57000,
  shippingFee: 3000,
  targetCount: 10,
  participantCount: 10,
  organizerNotice: '입금 후 앱에서 ‘입금했어요’를 눌러 주세요.',
  paymentDeadline: inHours(5.7),
};
gonggus[12] = {
  id: 12,
  title: '무향 세제 리필 6개',
  category: '생활용품',
  productPrice: 84000,
  shippingFee: 3000,
  targetCount: 6,
  participantCount: 6,
  organizerNotice: '학생회관 1층 보관함 A-03 또는 중앙도서관 1층 로비에서 수령하세요.',
  paymentDeadline: inHours(-48),
};
pickups[11] = [...pickups[1]];
pickups[12] = [
  {
    method: '비대면',
    place: '학생회관 1층 보관함 A-03',
    directions: '학생회관 정문 → 1층 오른쪽 복도 → A-03',
    startAt: null,
    endAt: inHours(30),
  },
  {
    method: '대면',
    place: '중앙도서관 1층 로비',
    directions: null,
    startAt: inHours(26),
    endAt: inHours(27),
  },
];

type Seed = [name: string, department: string, option: string, status: Participation['status']];

const makeParticipants = (
  gongguId: number,
  firstId: number,
  amount: number,
  seeds: Seed[],
): Participation[] => {
  const deadline = gonggus[gongguId].paymentDeadline ?? inHours(24);
  return seeds.map(([name, department, option, status], i) => {
    const reported = status !== '입금대기';
    return {
      id: firstId + i,
      gongguId,
      participantName: name,
      department,
      optionLabel: option,
      quantity: 1,
      amount,
      status,
      paymentDeadline: deadline,
      depositorName: reported ? name : null,
      reportedAt: reported ? inHours(-1 - i) : null,
      reportCount: reported ? 1 : 0,
      rejectReason: status === '반려' ? '금액 불일치' : null,
      rejectMessage:
        status === '반려' ? '5,000원만 입금됐어요. 1,000원을 추가로 보내 주세요.' : null,
      pickupMethod: i % 2 ? '대면' : '비대면',
      pickedUpAt: status === '수령완료' ? inHours(-1) : null,
    };
  });
};

participationStore.push(
  ...makeParticipants(11, 1101, 6000, [
    ['김모구', '식품영양학과', '플레인', '입금확인'],
    ['이공구', '경영학과', '플레인', '확인대기'],
    ['박나눔', '컴퓨터공학과', '딸기', '확인대기'],
    ['최함께', '심리학과', '플레인', '입금대기'],
    ['정모아', '국어국문학과', '딸기', '반려'],
    ['강반반', '경제학과', '플레인', '입금확인'],
    ['조같이', '화학과', '딸기', '입금확인'],
    ['윤나래', '디자인학과', '플레인', '확인대기'],
    ['한모음', '수학과', '플레인', '입금확인'],
    ['서같이', '영어영문학과', '딸기', '입금확인'],
  ]),
  ...makeParticipants(12, 1201, 14500, [
    ['김모구', '식품영양학과', '무향', '수령완료'],
    ['이모구', '경영학과', '무향', '수령완료'],
    ['박나눔', '컴퓨터공학과', '무향', '수령대기'],
    ['최함께', '심리학과', '무향', '수령대기'],
    ['정모아', '국어국문학과', '무향', '수령대기'],
    ['강반반', '경제학과', '무향', '수령대기'],
  ]),
);

const findParticipation = (participationId: number) =>
  participationStore.find((x) => x.id === participationId);

export const mockGetParticipants = (gongguId: number) => {
  const gonggu = gonggus[gongguId];
  if (!gonggu) return notFound();
  const participants = participationStore.filter((p) => p.gongguId === gongguId);
  participants.forEach(applyAutoExpire);
  const response: ParticipantListResponse = {
    isOrganizer: ORGANIZED_GONGGU_IDS.includes(gongguId),
    gonggu,
    participants,
    pickups: pickups[gongguId] ?? [],
  };
  return delay(response);
};

export const mockConfirmPayment = (participationId: number) => {
  const p = findParticipation(participationId);
  if (!p) return notFound();
  if (p.status !== '확인대기')
    return Promise.reject(new Error('확인대기 상태의 신고만 확인할 수 있어요.'));
  p.status = '입금확인';
  p.rejectReason = null;
  p.rejectMessage = null;
  return delay(p);
};

export const mockRejectPayment = (participationId: number, body: RejectPaymentRequest) => {
  const p = findParticipation(participationId);
  if (!p) return notFound();
  if (p.status !== '확인대기')
    return Promise.reject(new Error('확인대기 상태의 신고만 반려할 수 있어요.'));
  p.status = '반려';
  p.rejectReason = body.reason;
  p.rejectMessage = body.message;
  return delay(p);
};

// ── 수령 ──────────────────────────────

export const mockUpdateMeetPickup = (gongguId: number, body: UpdateMeetPickupRequest) => {
  if (!gonggus[gongguId]) return notFound();
  if (!ORGANIZED_GONGGU_IDS.includes(gongguId)) {
    return Promise.reject(new Error('개설자만 수령 장소를 바꿀 수 있어요.'));
  }
  const meet: PickupInfo = { method: '대면', directions: null, ...body };
  const others = (pickups[gongguId] ?? []).filter((x) => x.method !== '대면');
  pickups[gongguId] = [...others, meet];
  return delay(meet);
};

// [추측] 참여자의 '수령 완료하기'와 개설자 체크리스트가 같은 값을 바꾼다
export const mockCheckPickup = (participationId: number, body: CheckPickupRequest) => {
  const p = findParticipation(participationId);
  if (!p) return notFound();
  if (!canCheckPickup(p)) {
    return Promise.reject(new Error('수령 단계의 참여만 수령 체크할 수 있어요.'));
  }
  p.status = body.pickedUp ? '수령완료' : '수령대기';
  p.pickedUpAt = body.pickedUp ? new Date().toISOString() : null;
  return delay(p);
};
