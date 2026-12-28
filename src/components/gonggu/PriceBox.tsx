import { View } from 'react-native';

import AppText from '@/components/common/AppText';
import Card from '@/components/common/Card';

interface PriceBoxProps {
  formula: string; // (상품가 57,000원 + 배송비 3,000원) ÷ 10명
  price: string; // 6,000원
  label?: string; // 기본 '1인당 예상 금액'
  note?: string; // 아래 작은 설명
  title?: string; // 기본 '가격은 이렇게 나눠요'
}

// 가격 박스 — 나눠 내는 구조를 보여 준다
export default function PriceBox({
  formula,
  price,
  label = '1인당 예상 금액',
  note,
  title = '가격은 이렇게 나눠요',
}: PriceBoxProps) {
  return (
    <Card tone="lavender" className="gap-1.5">
      <AppText variant="label" color="accentText">
        {title}
      </AppText>
      <AppText variant="caption" color="secondary">
        {formula}
      </AppText>
      <View className="mt-1 flex-row items-center justify-between">
        <AppText variant="bodyStrong">{label}</AppText>
        <AppText variant="price" color="accentText">
          {price}
        </AppText>
      </View>
      {note ? (
        <AppText variant="caption" color="muted">
          {note}
        </AppText>
      ) : null}
    </Card>
  );
}
