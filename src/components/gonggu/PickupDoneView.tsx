import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import Header from '@/components/common/Header';
import KeyValueRow from '@/components/common/KeyValueRow';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import type { MyParticipationResponse } from '@/types/participation';

interface PickupDoneViewProps {
  data: MyParticipationResponse;
  onGoMyGonggu: () => void; // '내 공구로'
}

// B16 수령 완료 (상태: 수령완료)
export default function PickupDoneView({ data, onGoMyGonggu }: PickupDoneViewProps) {
  const { participation: p, gonggu, pickup } = data;
  return (
    <Screen
      header={<Header title="수령 완료" />}
      footer={<Button label="내 공구로" onPress={onGoMyGonggu} />}
    >
      <PageTitle
        title="수령을 완료했어요"
        desc="함께해서 더 가벼운 구매였어요. 개설자의 최종 확인 후 나눔이 완료돼요."
      />
      <Card tone="green" className="gap-2">
        <KeyValueRow label="공구" value={gonggu.title} />
        <KeyValueRow
          label="수령 방법"
          value={pickup ? `${pickup.method} · ${pickup.place}` : p.pickupMethod}
        />
        <KeyValueRow label="수령 상태" value="참여자 수령 완료" valueColor="green" />
        <KeyValueRow label="다음 단계" value="개설자 나눔 완료 처리" />
      </Card>
    </Screen>
  );
}
