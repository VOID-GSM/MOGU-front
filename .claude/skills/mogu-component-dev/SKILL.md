---
name: mogu-component-dev
description: MOGU에서 재사용 컴포넌트(버튼, 입력창, 공구 카드, 상태 뱃지 등)를 만들거나 고칠 때 사용.
---

# 컴포넌트 개발

## 위치와 이름

- 여러 화면에서 쓰는 것 → `src/components/common/`
- 공구에서만 쓰는 것 → `src/components/gonggu/`
- 파일 이름과 컴포넌트 이름은 **PascalCase**로 같게 한다. (`GongguCard.tsx` → `export default function GongguCard`)

## 기본 형태

```tsx
import { Pressable, Text } from 'react-native';

// props 타입은 컴포넌트 바로 위에 interface로 정의한다
interface ButtonProps {
  title: string;                   // 버튼 글자
  onPress: () => void;             // 눌렀을 때 실행할 함수
  disabled?: boolean;              // 비활성화 여부 (선택)
  variant?: 'primary' | 'outline'; // 모양 (선택, 기본 primary)
}

export default function Button({
  title,
  onPress,
  disabled = false,
  variant = 'primary',
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      // NativeWind: className으로 Tailwind 클래스를 쓴다
      className={`items-center rounded-xl px-4 py-3 ${
        variant === 'primary' ? 'bg-primary' : 'border border-primary'
      } ${disabled ? 'opacity-40' : ''}`}
    >
      <Text
        className={
          variant === 'primary' ? 'font-semibold text-white' : 'font-semibold text-primary'
        }
      >
        {title}
      </Text>
    </Pressable>
  );
}
```

## 규칙

- 스타일은 NativeWind `className`만 쓴다. `StyleSheet.create`는 NativeWind로 안 되는 경우에만 쓴다.
- 색상은 `tailwind.config.js`의 테마 색(`primary` 등)을 쓰고, `#xxxxxx`를 직접 쓰지 않는다.
- 컴포넌트 안에서 서버 통신을 하지 않는다. 데이터는 props로 받는다.
- 누를 수 있는 요소에는 손가락으로 누르기 충분하게 패딩을 준다.
- 디자인(피그마)에 있는 이름과 비슷하게 이름을 짓는다.
