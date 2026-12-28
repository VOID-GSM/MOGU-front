/**
 * [임시 확인용] 개설자 참여자 입금 목록
 * TODO: 개설자 관리 화면(gonggu/[id]/manage, M04)이 생기면 ParticipantPaymentRow 를 그 화면의
 * '입금 확인' 탭에 넣고 이 파일은 삭제한다.
 */
import { router, useLocalSearchParams } from 'expo-router';

import { getErrorMessage } from '@/api/error';
import EmptyState from '@/components/common/EmptyState';
import Header from '@/components/common/Header';
import PageTitle from '@/components/common/PageTitle';
import QueryStateScreen from '@/components/common/QueryStateScreen';
import Screen from '@/components/common/Screen';
import OrganizerOnlyScreen from '@/components/gonggu/OrganizerOnlyScreen';
import ParticipantPaymentRow from '@/components/gonggu/ParticipantPaymentRow';
import { useParticipants } from '@/hooks/api/useParticipants';

export default function DevParticipantListScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gongguId = Number(id);
  const { data, isPending, isError, error, refetch } = useParticipants(gongguId);

  if (isPending || isError) {
    return (
      <QueryStateScreen
        title="참여자 입금 확인"
        errorMessage={isError ? getErrorMessage(error) : undefined}
        onRetry={refetch}
      />
    );
  }
  if (!data.isOrganizer) return <OrganizerOnlyScreen title="참여자 입금 확인" />;

  const confirmed = data.participants.filter((p) => p.status === '입금확인').length;

  return (
    <Screen header={<Header title="참여자 입금 확인" />} contentClassName="gap-2.5">
      <PageTitle
        title={data.gonggu.title}
        desc={`참여자 ${data.participants.length}명 · 입금 확인 ${confirmed}명`}
      />
      {data.participants.length === 0 ? (
        <EmptyState title="아직 참여자가 없어요" body="참여자가 생기면 여기서 입금을 확인해요." />
      ) : (
        data.participants.map((p) => (
          <ParticipantPaymentRow
            key={p.id}
            participation={p}
            onPress={() =>
              router.push({
                pathname: '/gonggu/[id]/participants/[participationId]/payment',
                params: { id: gongguId, participationId: p.id },
              })
            }
          />
        ))
      )}
    </Screen>
  );
}
