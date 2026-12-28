import * as Clipboard from 'expo-clipboard';
import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import PaymentExpiredView from '@/components/gonggu/PaymentExpiredView';
import PaymentGuideView from '@/components/gonggu/PaymentGuideView';
import PaymentRejectedView from '@/components/gonggu/PaymentRejectedView';
import PaymentReportedView from '@/components/gonggu/PaymentReportedView';
import { useMyParticipation } from '@/hooks/api/useMyParticipation';
import { useToast } from '@/hooks/useToast';

// TODO: '내 공구' 탭이 생기면 그 화면으로 이동한다 (지금은 홈)
const goMyGonggu = () => router.replace('/');

/**
 * 입금 화면 — 내 참여 상태에 따라 화면이 바뀐다
 * 입금대기 → B09 입금 안내 / 확인대기·입금확인 이후 → B10 / 반려 → B11 / 기한초과 → B14
 * 입금 신고 후 쿼리가 다시 불러와지면 이 화면이 바로 B10 으로 바뀐다.
 */
export default function PaymentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useMyParticipation(gongguId);
  const { toastMessage, showToast } = useToast();

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="입금 안내"
        errorMessage={
          isError ? getErrorMessage(error, '입금 정보를 불러오지 못했어요.') : undefined
        }
        onRetry={refetch}
      />
    );
  }

  const goReport = () =>
    router.push({ pathname: '/gonggu/[id]/payment-report', params: { id: gongguId } });
  const goDeadline = () =>
    router.push({ pathname: '/gonggu/[id]/payment-deadline', params: { id: gongguId } });

  // 계좌번호 복사 + 토스트 (웹에서는 브라우저가 막으면 false 가 돌아온다)
  const copyAccount = async () => {
    const copied = await Clipboard.setStringAsync(data.account.accountNumber);
    showToast(copied ? '계좌번호를 복사했어요' : '복사하지 못했어요. 직접 입력해 주세요');
  };

  switch (data.participation.status) {
    case '입금대기':
      return (
        <PaymentGuideView
          data={data}
          toastMessage={toastMessage}
          onCopyAccount={copyAccount}
          onReport={goReport}
        />
      );
    case '반려':
      return <PaymentRejectedView data={data} onReReport={goReport} onShowDeadline={goDeadline} />;
    case '기한초과':
      return <PaymentExpiredView data={data} onGoMyGonggu={goMyGonggu} />;
    default:
      // 확인대기, 입금확인, 수령대기, 수령완료
      return (
        <PaymentReportedView data={data} onGoMyGonggu={goMyGonggu} onShowDeadline={goDeadline} />
      );
  }
}
