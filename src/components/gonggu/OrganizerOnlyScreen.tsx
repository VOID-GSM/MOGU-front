import EmptyState from '@/components/common/EmptyState';
import Header from '@/components/common/Header';
import Screen from '@/components/common/Screen';

interface OrganizerOnlyScreenProps {
  title: string; // 헤더 제목
  message?: { title: string; body: string }; // 기본: 개설자 전용 안내
}

// 개설자 전용 화면에 참여자가 들어왔거나, 대상을 찾지 못했을 때 보여 준다
export default function OrganizerOnlyScreen({
  title,
  message = {
    title: '개설자만 볼 수 있어요',
    body: '이 공구를 개설한 사람만 입금 확인과 수령 체크를 할 수 있어요.',
  },
}: OrganizerOnlyScreenProps) {
  return (
    <Screen header={<Header title={title} />} scroll={false}>
      <EmptyState icon="lock-closed-outline" title={message.title} body={message.body} />
    </Screen>
  );
}
