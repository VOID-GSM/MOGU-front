import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import { useThemeColors } from '@/hooks/useThemeColors';

interface ImagePlaceholderProps {
  label?: string;
}

// 상품 이미지 자리 (170px) — 실제 이미지가 생기기 전까지 쓴다
export default function ImagePlaceholder({
  label = '상품 이미지 자리예요',
}: ImagePlaceholderProps) {
  const colors = useThemeColors();
  return (
    <View className="h-[170px] items-center justify-center gap-1.5 rounded-[14px] bg-lavender">
      <Ionicons name="image-outline" size={26} color={colors.accentText} />
      <AppText variant="caption" color="muted">
        {label}
      </AppText>
    </View>
  );
}
