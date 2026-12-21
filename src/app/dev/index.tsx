/**
 * [임시 확인용] 참여·입금·수령 화면 시나리오 목록
 * TODO: 공구 상세·개설자 관리·내 공구 화면이 연결되면 이 폴더(src/app/dev)는 통째로 삭제한다.
 * mock 데이터(src/api/mocks/participation.ts)의 공구 id 와 맞춰 두었다.
 */
import { router, type Href } from 'expo-router';
import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import Header from '@/components/common/Header';
import Notice from '@/components/common/Notice';
import Screen from '@/components/common/Screen';
import SectionHead from '@/components/common/SectionHead';

interface Scenario {
  label: string;
  href: Href;
}

const BUYER_SCENARIOS: Scenario[] = [
  {
    label: 'B08 내 공구 상세 · 입금대기 (공구 1)',
    href: { pathname: '/dev/my-gonggu/[id]', params: { id: 1 } },
  },
  {
    label: 'B09 입금 안내 → B10 신고 (공구 1)',
    href: { pathname: '/gonggu/[id]/payment', params: { id: 1 } },
  },
  {
    label: 'B11 입금 반려 (공구 2)',
    href: { pathname: '/gonggu/[id]/payment', params: { id: 2 } },
  },
  {
    label: 'B14 기한 초과 · 자동 취소 (공구 3)',
    href: { pathname: '/gonggu/[id]/payment', params: { id: 3 } },
  },
  {
    label: 'B15 내 공구 상세 · 수령 → B16 수령 완료 (공구 4)',
    href: { pathname: '/dev/my-gonggu/[id]', params: { id: 4 } },
  },
  {
    label: 'M15 입금 마감 안내 · 참여자 (공구 1)',
    href: { pathname: '/gonggu/[id]/payment-deadline', params: { id: 1 } },
  },
];

const ORGANIZER_PAYMENT_SCENARIOS: Scenario[] = [
  {
    label: '참여자 입금 목록 → M13 확인 / M14 반려 (공구 11)',
    href: { pathname: '/dev/participants/[id]', params: { id: 11 } },
  },
  {
    label: '개설자 화면에 참여자로 접근 (공구 1)',
    href: { pathname: '/dev/participants/[id]', params: { id: 1 } },
  },
  {
    label: 'M15 입금 마감 안내 · 개설자 (공구 11)',
    href: {
      pathname: '/gonggu/[id]/payment-deadline',
      params: { id: 11, role: 'organizer' },
    },
  },
];

const ORGANIZER_PICKUP_SCENARIOS: Scenario[] = [
  {
    label: 'M17 수령 체크리스트 (공구 12)',
    href: { pathname: '/gonggu/[id]/pickup/checklist', params: { id: 12 } },
  },
  {
    label: 'M16 대면 수령 장소 설정 (공구 12)',
    href: { pathname: '/gonggu/[id]/pickup/meet', params: { id: 12 } },
  },
  {
    label: '수령 체크리스트에 참여자로 접근 (공구 4)',
    href: { pathname: '/gonggu/[id]/pickup/checklist', params: { id: 4 } },
  },
];

function ScenarioList({ title, items }: { title: string; items: Scenario[] }) {
  return (
    <View className="gap-2">
      <SectionHead title={title} />
      {items.map((s) => (
        <Button
          key={s.label}
          label={s.label}
          variant="secondary"
          size="md"
          onPress={() => router.push(s.href)}
        />
      ))}
    </View>
  );
}

export default function DevScenarioScreen() {
  return (
    <Screen header={<Header title="임시 확인용 화면" />}>
      <Notice
        icon="construct-outline"
        title="개발 확인용 화면이에요"
        body="mock 데이터로 동작해요. 앱을 다시 시작하면 상태가 처음으로 돌아가요."
      />
      <ScenarioList title="구매자 · 입금" items={BUYER_SCENARIOS} />
      <ScenarioList title="개설자 · 입금 확인" items={ORGANIZER_PAYMENT_SCENARIOS} />
      <ScenarioList title="개설자 · 수령" items={ORGANIZER_PICKUP_SCENARIOS} />
      <AppText variant="caption" color="muted">
        라이트/다크 확인은 기기 설정의 화면 모드를 바꿔 주세요.
      </AppText>
    </Screen>
  );
}
