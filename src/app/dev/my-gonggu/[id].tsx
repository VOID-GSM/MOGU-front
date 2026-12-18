/**
 * [임시 확인용] 내 공구 상세 (B08 / B15)
 * TODO: 공구 상세 화면(gonggu/[id]/index)이 만들어지면 그 화면에 MyPaymentSection·PriceFooter 를 넣고
 * 이 파일은 삭제한다. 상세 화면은 다른 팀원 담당이라 여기서는 섹션 확인용으로만 조립했다.
 */
import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import AppText from '@/components/common/AppText';
import Header from '@/components/common/Header';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import Screen from '@/components/common/Screen';
import ImagePlaceholder from '@/components/gonggu/ImagePlaceholder';
import MyPaymentSection from '@/components/gonggu/MyPaymentSection';
import PriceFooter from '@/components/gonggu/PriceFooter';
import { useMyParticipation } from '@/hooks/api/useMyParticipation';
import { isPaymentStage } from '@/utils/participation';
import { formatWon } from '@/utils/price';

export default function DevMyGongguDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useMyParticipation(gongguId);

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="공구 상세"
        errorMessage={
          isError ? getErrorMessage(error, '공구 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  const { participation: p } = data;
  const goPayment = () =>
    router.push({ pathname: '/gonggu/[id]/payment', params: { id: gongguId } });

  if (isPaymentStage(p.status)) {
    return (
      <Screen
        header={<Header title="공구 상세" center />}
        footer={
          <PriceFooter
            label="입금할 금액"
            price={formatWon(p.amount)}
            cta="입금 안내 보기"
            onPress={goPayment}
          />
        }
      >
        <ImagePlaceholder label="모집 완료 · 입금 진행 중" />
        <MyPaymentSection data={data} />
      </Screen>
    );
  }

  // 수령 단계 섹션(B15)은 수령 작업에서 추가한다
  return (
    <Screen header={<Header title="공구 상세" center />}>
      <AppText variant="body" color="secondary">
        수령 단계 화면은 준비 중이에요.
      </AppText>
    </Screen>
  );
}
