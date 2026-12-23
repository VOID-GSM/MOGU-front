import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { getErrorMessage } from '@/api/error';
import ProfileCard from '@/components/auth/ProfileCard';
import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';
import CheckRow from '@/components/common/CheckRow';
import Divider from '@/components/common/Divider';
import ErrorState from '@/components/common/ErrorState';
import Header from '@/components/common/Header';
import LoadingState from '@/components/common/LoadingState';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import { useLogout } from '@/hooks/api/useLogout';
import { useMyInfo } from '@/hooks/api/useMyInfo';
import { useSaveAgreements } from '@/hooks/api/useSaveAgreements';
import { skipAgreement } from '@/stores/authStore';

// A03 정보 확인 · 약관 동의
export default function AgreementScreen() {
  const [termsOfService, setTermsOfService] = useState(false);
  const [privacyPolicy, setPrivacyPolicy] = useState(false);
  const { data: info, isPending, isError, error, refetch } = useMyInfo();
  const { mutate: save, isPending: isSaving, error: saveError } = useSaveAgreements();
  const { mutate: logout } = useLogout();

  // 이미 동의한 계정이면 바로 홈으로 간다 (동의를 저장하는 중에는 A05 로 가야 해서 제외)
  const isAlreadyAgreed = !!info?.termsAgreed && !isSaving;
  useEffect(() => {
    if (isAlreadyAgreed) void skipAgreement();
  }, [isAlreadyAgreed]);

  // 동의하지 않고 뒤로 가면 로그아웃하고 A01 로 돌아간다
  const header = <Header title="정보 확인" onBack={() => logout()} />;

  if (isPending || isAlreadyAgreed) {
    return (
      <Screen header={header} scroll={false}>
        <LoadingState />
      </Screen>
    );
  }
  if (isError) {
    return (
      <Screen header={header} scroll={false}>
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      </Screen>
    );
  }

  return (
    <Screen
      header={header}
      footer={
        <View className="gap-2">
          {saveError ? (
            <AppText variant="caption" color="danger" center>
              {getErrorMessage(saveError, '동의를 저장하지 못했어요. 다시 시도해 주세요.')}
            </AppText>
          ) : null}
          <Button
            label="동의하고 시작하기"
            disabled={!termsOfService || !privacyPolicy}
            loading={isSaving}
            onPress={() => save({ termsOfService, privacyPolicy })}
          />
        </View>
      }
    >
      <PageTitle
        title="학교 계정 정보를 확인해 주세요"
        desc="DataGSM에서 가져온 정보로 바로 시작해요. 따로 입력할 건 없어요."
      />
      <ProfileCard info={info} />
      <Notice
        icon="person-circle-outline"
        title="모구는 실명으로 운영돼요"
        body="공구를 함께하는 개설자와 참여자에게 이름이 표시돼요. 정보가 다르면 DataGSM에서 수정해 주세요."
      />
      <Divider />
      <View>
        <CheckRow
          label="[필수] 서비스 이용약관 동의"
          checked={termsOfService}
          onChange={setTermsOfService}
          disabled={isSaving}
        />
        <CheckRow
          label="[필수] 개인정보 처리방침 동의"
          checked={privacyPolicy}
          onChange={setPrivacyPolicy}
          disabled={isSaving}
        />
      </View>
    </Screen>
  );
}
