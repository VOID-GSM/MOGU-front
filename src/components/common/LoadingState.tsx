import { ActivityIndicator, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

import AppText from './AppText';

interface LoadingStateProps {
  message?: string;
}

// 데이터를 불러오는 중 화면
export default function LoadingState({ message = '불러오는 중이에요' }: LoadingStateProps) {
  const colors = useThemeColors();
  return (
    <View className="flex-1 items-center justify-center gap-3 py-12">
      <ActivityIndicator color={colors.primary} />
      <AppText variant="caption" color="muted">
        {message}
      </AppText>
    </View>
  );
}
