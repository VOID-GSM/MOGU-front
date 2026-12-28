import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Header from '@/components/common/Header';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import Screen from '@/components/common/Screen';
import PickupDoneView from '@/components/gonggu/PickupDoneView';
import { useMyParticipation } from '@/hooks/api/useMyParticipation';

// TODO: '내 공구' 탭이 생기면 그 화면으로 이동한다 (지금은 홈)
const goMyGonggu = () => router.replace('/');
const goBack = () => (router.canGoBack() ? router.back() : goMyGonggu());

/**
 * B16 수령 완료
 * 내 공구 상세(B15)에서 '수령 완료하기'가 성공하면 이 화면으로 온다.
 * 아직 수령완료가 아니면(주소로 바로 들어온 경우) 안내만 보여 준다.
 */
export default function PickupDoneScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useMyParticipation(gongguId);

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="수령 완료"
        errorMessage={
          isError ? getErrorMessage(error, '수령 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  if (data.participation.status !== '수령완료') {
    return (
      <Screen
        header={<Header title="수령 완료" />}
        footer={<Button label="돌아가기" variant="secondary" onPress={goBack} />}
      >
        <EmptyState
          icon="cube-outline"
          title="아직 수령 완료 전이에요"
          body="상품을 받은 뒤 공구 상세에서 '수령 완료하기'를 눌러 주세요."
        />
      </Screen>
    );
  }

  return <PickupDoneView data={data} onGoMyGonggu={goMyGonggu} />;
}
