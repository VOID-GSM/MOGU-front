/**
 * [임시 확인용] 내 공구 상세 (B08 / B15)
 * TODO: 공구 상세 화면(gonggu/[id]/index)이 만들어지면 그 화면에 MyPaymentSection·MyPickupSection·PriceFooter 를 넣고
 * 이 파일은 삭제한다. 상세 화면은 다른 팀원 담당이라 여기서는 섹션 확인용으로만 조립했다.
 */
import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import Header from '@/components/common/Header';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import Screen from '@/components/common/Screen';
import Toast from '@/components/common/Toast';
import ImagePlaceholder from '@/components/gonggu/ImagePlaceholder';
import MyPaymentSection from '@/components/gonggu/MyPaymentSection';
import MyPickupSection from '@/components/gonggu/MyPickupSection';
import PriceFooter from '@/components/gonggu/PriceFooter';
import { useCheckPickup } from '@/hooks/api/useCheckPickup';
import { useMyParticipation } from '@/hooks/api/useMyParticipation';
import { useToast } from '@/hooks/useToast';
import { canCompletePickup, isPaymentStage } from '@/utils/participation';
import { formatWon } from '@/utils/price';

export default function DevMyGongguDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useMyParticipation(gongguId);
  const checkPickup = useCheckPickup(gongguId);
  const { toastMessage, showToast } = useToast();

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
  const goPickupDone = () =>
    router.push({ pathname: '/gonggu/[id]/pickup-done', params: { id: gongguId } });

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

  // 수령 단계 (B15): 입금확인 → 수령대기 → 수령완료
  const pickedUp = p.status === '수령완료';
  const canComplete = canCompletePickup(p);
  const completePickup = () =>
    checkPickup.mutate(
      { participationId: p.id, pickedUp: true },
      {
        onSuccess: goPickupDone,
        onError: (e) => showToast(getErrorMessage(e, '수령 완료를 저장하지 못했어요.')),
      },
    );

  return (
    <Screen
      header={<Header title="공구 상세" center />}
      overlay={<Toast message={toastMessage} />}
      footer={
        <PriceFooter
          label="입금 확인 완료 ·"
          price={formatWon(p.amount)}
          cta={
            pickedUp
              ? '수령 완료 내역 보기'
              : canComplete
                ? '수령 완료하기'
                : '상품이 도착하면 수령할 수 있어요'
          }
          onPress={pickedUp ? goPickupDone : completePickup}
          disabled={(!pickedUp && !canComplete) || checkPickup.isPending}
        />
      }
    >
      <ImagePlaceholder label="구매 완료 · 수령 안내" />
      <MyPickupSection data={data} />
    </Screen>
  );
}
