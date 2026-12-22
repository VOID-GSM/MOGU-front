import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import EmptyState from '@/components/common/EmptyState';
import Header from '@/components/common/Header';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';

import PaymentDeadlineCard from './PaymentDeadlineCard';

const STEPS = [
  '입금 후 ‘입금했어요’를 눌러 신고',
  '신고한 참여자는 확인대기로 유지',
  '신고가 없으면 기한 초과로 자동 취소',
  '반려된 경우 기한 내 수정 후 재신고',
] as const;

interface PaymentDeadlineViewProps {
  deadline: string | null; // 입금 마감 (아직 없으면 null)
  onConfirm: () => void; // '입금 안내 확인하기'
}

// M15 입금 마감 안내 (개설자·참여자 공통)
export default function PaymentDeadlineView({ deadline, onConfirm }: PaymentDeadlineViewProps) {
  return (
    <Screen
      header={<Header title="입금 마감 안내" />}
      footer={<Button label="입금 안내 확인하기" onPress={onConfirm} />}
    >
      <PageTitle
        title="입금 마감을 놓치지 마세요"
        desc="개설자와 참여자에게 같은 마감 시각을 안내해요."
      />
      {deadline ? (
        <PaymentDeadlineCard deadline={deadline} large />
      ) : (
        <EmptyState
          icon="time-outline"
          title="아직 입금 마감이 정해지지 않았어요"
          body="모집이 마감되면 입금 마감 시각을 알려드려요."
        />
      )}
      <Card className="gap-2.5">
        {STEPS.map((step, i) => (
          <View key={step} className="flex-row items-center gap-2.5">
            <View className="w-5 items-center">
              <AppText variant="label" color="accentText">
                {i + 1}
              </AppText>
            </View>
            <AppText variant="body" color="secondary" className="flex-1">
              {step}
            </AppText>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
