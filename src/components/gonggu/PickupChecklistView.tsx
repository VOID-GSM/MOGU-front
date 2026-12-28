import { View } from 'react-native';

import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Header from '@/components/common/Header';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import Toast from '@/components/common/Toast';
import type { Participation, PickupInfo } from '@/types/participation';
import { formatShortDateTime } from '@/utils/date';
import { canCheckPickup } from '@/utils/participation';

import PickupCheckRow from './PickupCheckRow';

interface PickupChecklistViewProps {
  participants: Participation[]; // 공구의 전체 참여자
  pickups: PickupInfo[]; // 수령 방법별 안내
  checkingId: number | null; // 수령 체크 요청 중인 참여 id
  toastMessage: string | null;
  onToggle: (p: Participation) => void;
  onEditMeet: () => void; // 대면 수령 장소 설정(M16)으로
}

// 참여자가 고른 수령 방법의 안내 한 줄: '대면 · 11.24 17:00' / '비대면 · 보관함 A-03'
const describePickup = (p: Participation, pickups: PickupInfo[]) => {
  const info = pickups.find((x) => x.method === p.pickupMethod);
  if (!info) return `${p.pickupMethod} · 안내 준비 중`;
  return info.method === '대면' && info.startAt
    ? `대면 · ${formatShortDateTime(info.startAt)}`
    : `${info.method} · ${info.place}`;
};

// M17 참여자 수령 체크리스트 (개설자)
export default function PickupChecklistView({
  participants,
  pickups,
  checkingId,
  toastMessage,
  onToggle,
  onEditMeet,
}: PickupChecklistViewProps) {
  // 입금이 확인된 참여자만 수령 대상이다
  const targets = participants.filter(canCheckPickup);
  const doneCount = targets.filter((p) => p.status === '수령완료').length;

  return (
    <Screen
      header={<Header title="수령 체크리스트" />}
      overlay={<Toast message={toastMessage} />}
      contentClassName="gap-2.5"
      // TODO: 개설자 관리 화면(M04)이 생기면 디자인대로 하단에 '전체 진행 관리' 버튼을 연결한다
    >
      <PageTitle
        title="한 명씩, 빠짐없이"
        desc={`수령 대상 ${targets.length}명 · 수령 완료 ${doneCount}명 · 각 행을 눌러 수령 여부를 체크해요.`}
      />
      {pickups.length > 0 ? (
        <View className="flex-row flex-wrap gap-1">
          {pickups.map((x) => (
            <Badge key={x.method} label={`${x.method} ${x.place}`} tone="neutral" />
          ))}
        </View>
      ) : null}
      {targets.length === 0 ? (
        <EmptyState
          icon="cube-outline"
          title="아직 수령할 참여자가 없어요"
          body="입금이 확인된 참여자가 여기에 보여요."
        />
      ) : (
        targets.map((p) => (
          <PickupCheckRow
            key={p.id}
            name={p.department ? `${p.participantName} · ${p.department}` : p.participantName}
            sub={describePickup(p, pickups)}
            checked={p.status === '수령완료'}
            disabled={checkingId === p.id}
            onToggle={() => onToggle(p)}
          />
        ))
      )}
      <Button label="대면 수령 장소 설정" variant="secondary" size="md" onPress={onEditMeet} />
    </Screen>
  );
}
