import { ActivityIndicator, View } from 'react-native';

import AppText from '@/components/common/AppText';
import { useThemeColors } from '@/hooks/useThemeColors';

// A02 DataGSM 연결 중
export default function ConnectingView() {
  const colors = useThemeColors();
  return (
    <View
      className="flex-1 items-center justify-center gap-4 pb-[60px]"
      accessibilityLiveRegion="polite"
    >
      <View className="h-20 w-20 items-center justify-center rounded-full bg-lavender">
        <ActivityIndicator size="large" color={colors.accentText} />
      </View>
      <AppText variant="h2" center>
        {'DataGSM에서\n학교 계정을 확인하고 있어요'}
      </AppText>
      <AppText color="secondary" center>
        {'잠시만 기다려 주세요.\n확인이 끝나면 자동으로 이동해요.'}
      </AppText>
    </View>
  );
}
