import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Badge from '@/components/common/Badge';
import Divider from '@/components/common/Divider';
import Notice from '@/components/common/Notice';
import type { MyParticipationResponse } from '@/types/participation';
import { formatDateTime } from '@/utils/date';
import { PARTICIPATION_STATUS_LABEL, PARTICIPATION_STATUS_TONE } from '@/utils/participation';
import { formatPriceFormula, formatWon } from '@/utils/price';

import PickupMethodInfo from './PickupMethodInfo';
import PriceBox from './PriceBox';
import ProgressBar from './ProgressBar';

interface MyPickupSectionProps {
  data: MyParticipationResponse;
}

/**
 * B15 내 공구 상세 · 수령 — 상세 화면 본문 (이미지 아래부터)
 * 공구 상세 화면(gonggu/[id]/index)에서 내 참여 상태가 수령 단계일 때 넣어 쓴다.
 * 하단에는 PriceFooter('입금 확인 완료 ·' / '수령 완료하기')를 함께 둔다.
 */
export default function MyPickupSection({ data }: MyPickupSectionProps) {
  const { participation: p, gonggu, pickup } = data;
  const people = gonggu.participantCount;
  const pickedUp = p.status === '수령완료';

  return (
    <>
      <View className="gap-2">
        <View className="flex-row flex-wrap gap-1">
          <Badge label="입금확인" tone="green" />
          <Badge
            label={pickedUp ? PARTICIPATION_STATUS_LABEL[p.status] : '수령 안내'}
            tone={pickedUp ? PARTICIPATION_STATUS_TONE[p.status] : 'primary'}
          />
          <Badge label={gonggu.category} tone="neutral" />
        </View>
        <AppText variant="title">{gonggu.title}</AppText>
      </View>
      <PriceBox
        formula={formatPriceFormula(gonggu.productPrice, gonggu.shippingFee, people)}
        label="1인당 확정 금액"
        price={formatWon(p.amount)}
        note={`${people}명 모집 완료 · 확정 금액 ${formatWon(p.amount)}`}
      />
      <View className="gap-2">
        <View className="flex-row items-center">
          <AppText variant="label" className="flex-1">
            {`${people}명 모집 완료 / 목표 ${gonggu.targetCount}명`}
          </AppText>
          <AppText variant="label" color="green">
            {`${Math.round((people / gonggu.targetCount) * 100)}%`}
          </AppText>
        </View>
        <ProgressBar value={people / gonggu.targetCount} tone="green" />
        {pickup ? (
          <AppText variant="caption" color="muted">
            수령 기한 {formatDateTime(pickup.endAt)}
          </AppText>
        ) : null}
      </View>
      <Divider />
      <PickupMethodInfo pickup={pickup} />
      {gonggu.organizerNotice ? (
        <Notice icon="megaphone-outline" title="개설자 공지" body={gonggu.organizerNotice} />
      ) : null}
      {pickup?.directions ? (
        <Notice
          tone="neutral"
          icon="navigate-outline"
          title={pickup.method === '비대면' ? '보관함 찾아가기' : '만나는 곳 찾아가기'}
          body={pickup.directions}
        />
      ) : null}
    </>
  );
}
