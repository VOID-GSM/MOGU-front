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

interface MyPaymentSectionProps {
  data: MyParticipationResponse;
}

/**
 * B08 내 공구 상세 · 입금 전 — 상세 화면 본문 (이미지 아래부터)
 * 공구 상세 화면(gonggu/[id]/index)에서 내 참여 상태가 입금 단계일 때 넣어 쓴다.
 * 하단에는 PriceFooter('입금할 금액' / '입금 안내 보기')를 함께 둔다.
 */
export default function MyPaymentSection({ data }: MyPaymentSectionProps) {
  const { participation: p, gonggu, pickup } = data;
  const people = gonggu.participantCount;

  return (
    <>
      <View className="gap-2">
        <View className="flex-row flex-wrap gap-1">
          <Badge
            label={PARTICIPATION_STATUS_LABEL[p.status]}
            tone={PARTICIPATION_STATUS_TONE[p.status]}
          />
          <Badge label="참여 확정" tone="green" />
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
        <AppText variant="caption" color="muted">
          입금 기한 {formatDateTime(p.paymentDeadline)}
        </AppText>
      </View>
      <Divider />
      <PickupMethodInfo pickup={pickup} />
      {gonggu.organizerNotice ? (
        <Notice icon="megaphone-outline" title="개설자 공지" body={gonggu.organizerNotice} />
      ) : null}
    </>
  );
}
