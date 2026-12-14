---
name: mogu-feature-dev
description: MOGU 화면(페이지) 단위 기능을 구현할 때 사용. 메인, 공구 상세, 공구 생성, 공구 관리, 마이페이지, 알림, 로그인 화면을 만들거나 고칠 때 쓴다.
---

# 화면 기능 개발

## 기술 스택

- React Native + Expo (expo-router로 화면 이동)
- TypeScript
- NativeWind (Tailwind 클래스로 스타일)
- ESLint + Prettier, npm

## 폴더 구조

Expo 기본 템플릿처럼 모든 코드는 `src/` 안에 둔다. (`src/app`이 Expo Router의 화면 폴더)

```
src/
  app/                        # 화면 (파일 이름 = 주소)
    (auth)/login.tsx          # 로그인
    (tabs)/index.tsx          # 메인 (공구 목록)
    (tabs)/notifications.tsx  # 알림
    (tabs)/mypage.tsx         # 마이페이지
    gonggu/create.tsx         # 공구 생성
    gonggu/[id]/index.tsx     # 공구 상세
    gonggu/[id]/manage.tsx    # 공구 관리 (개설자)
  components/
    common/                   # 버튼, 입력창, 헤더 등 공통
    gonggu/                   # 공구 카드, 가격 표시 등 공구 전용
  hooks/api/                  # 서버 통신 훅 (mogu-api-hook)
  api/                        # axios 인스턴스, API 함수
  types/                      # 타입 정의
  constants/                  # 색상, 상수
  utils/                      # 가격 계산 등 순수 함수
```

## 화면 파일 작성 규칙

- 화면 파일(`src/app/`)은 **조립만** 한다. 큰 UI 덩어리는 `src/components/`로 뺀다.
- 서버 데이터는 반드시 `src/hooks/api/`의 훅으로 가져온다. 화면에서 axios를 직접 부르지 않는다.
- 로딩 / 에러 / 빈 목록 상태를 모두 처리한다.
- 사람 구분(개설자·참여자)에 따라 보이는 버튼이 다르면 조건을 명확히 쓴다.
  ```tsx
  // 개설자만 '공구 관리' 버튼이 보인다
  {isOwner && <Button title="공구 관리" onPress={goManage} />}
  ```
- 가격 계산(1인당 가격 = (상품 가격 + 배송비) / 인원 등)은 `src/utils/`에 함수로 만들고 화면에서 불러 쓴다.

## 공구 진행 상태

`모집중 → 모집완료 → 입금완료 → 주문완료 → 배송중 → 나눔 완료`, 그리고 `모집실패`, `취소`.
상태 값은 `src/types/gonggu.ts`의 하나의 타입으로만 관리한다.

## 작업 순서

1. 기능명세서에서 해당 화면의 기능 목록을 확인한다 (`[미정]`이면 먼저 질문).
2. 필요한 타입 → API 훅 → 컴포넌트 → 화면 순서로 만든다.
3. `npm run lint`와 `npx tsc --noEmit`으로 확인한다.
4. 사용자에게 설명할 때는 코드에 **한국어 주석**을 달고, 수정한 파일은 **파일 전체 코드**로 보여 준다.
