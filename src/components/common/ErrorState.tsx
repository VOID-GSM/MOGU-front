import { View } from 'react-native';

import AppText from './AppText';
import Button from './Button';
import IconCircle from './IconCircle';

interface ErrorStateProps {
  message?: string; // 사용자에게 보여 줄 한국어 에러 문구
  onRetry?: () => void; // 있으면 '다시 시도' 버튼
}

// 데이터를 불러오지 못했을 때 화면
export default function ErrorState({
  message = '정보를 불러오지 못했어요.',
  onRetry,
}: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center gap-3 py-12">
      <IconCircle name="alert-circle-outline" tone="danger" />
      <AppText variant="h3" center>
        {message}
      </AppText>
      <AppText variant="caption" color="muted" center>
        잠시 후 다시 시도해 주세요.
      </AppText>
      {onRetry ? (
        <Button
          label="다시 시도"
          variant="secondary"
          size="md"
          onPress={onRetry}
          className="mt-2 self-stretch"
        />
      ) : null}
    </View>
  );
}
