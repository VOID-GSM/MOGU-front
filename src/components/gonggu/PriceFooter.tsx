import type { ReactNode } from 'react';
import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Button from '@/components/common/Button';

interface PriceFooterProps {
  label: string; // 입금할 금액
  price: string; // 6,000원
  cta: string; // 버튼 글자
  onPress: () => void;
  disabled?: boolean;
  left?: ReactNode; // 왼쪽 영역 (찜 버튼 등, 상세 화면에서 넣는다)
}

// 하단 금액 요약 + 버튼 (내 공구 상세 B08 / B15)
export default function PriceFooter({
  label,
  price,
  cta,
  onPress,
  disabled,
  left,
}: PriceFooterProps) {
  return (
    <View className="gap-2.5">
      <View className="flex-row items-center justify-between">
        {left ?? <View />}
        <AppText variant="label" color="secondary">
          {label}{' '}
          <AppText variant="h3" color="accentText">
            {price}
          </AppText>
        </AppText>
      </View>
      <Button label={cta} onPress={onPress} disabled={disabled} />
    </View>
  );
}
