---
name: mogu-api-hook
description: MOGU 백엔드 API를 연동하는 훅을 만들 때 사용. 공구 목록·상세·생성, 참여, 입금, 수령, 알림 등 서버 데이터를 가져오거나 보내는 코드를 작성할 때 쓴다.
---

# API 훅 개발

## 구조

모든 코드는 `src/` 안에 둔다.

```
src/
  api/
    client.ts         # axios 인스턴스 (baseURL, 토큰 자동 첨부)
    gonggu.ts         # 공구 관련 API 함수
    participation.ts  # 참여·입금 관련 API 함수
  hooks/api/
    useGongguList.ts
    useGongguDetail.ts
    useCreateGonggu.ts
  types/
    gonggu.ts         # 요청·응답 타입
```

- 서버 상태 관리는 **@tanstack/react-query**, 요청은 **axios**를 쓴다.
- 서버 주소는 `.env`의 `EXPO_PUBLIC_API_URL`로 관리한다. 코드에 주소를 직접 쓰지 않는다.

## 1. API 함수 (`src/api/gonggu.ts`)

```ts
import client from './client';
import type { Gonggu, GongguListResponse } from '@/types/gonggu';

// 공구 목록 가져오기 (카테고리 필터 선택)
export const getGongguList = async (category?: string) => {
  const { data } = await client.get<GongguListResponse>('/gonggu', {
    params: { category },
  });
  return data;
};

// 공구 상세 가져오기
export const getGongguDetail = async (id: number) => {
  const { data } = await client.get<Gonggu>(`/gonggu/${id}`);
  return data;
};
```

## 2. 조회 훅 (`src/hooks/api/useGongguDetail.ts`)

```ts
import { useQuery } from '@tanstack/react-query';
import { getGongguDetail } from '@/api/gonggu';

export const useGongguDetail = (id: number) =>
  useQuery({
    queryKey: ['gonggu', id], // 이 키로 캐시를 구분한다
    queryFn: () => getGongguDetail(id),
    enabled: !!id,            // id가 있을 때만 요청
  });
```

## 3. 변경 훅 (생성·수정·삭제·참여)

```ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { joinGonggu } from '@/api/participation';

export const useJoinGonggu = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: joinGonggu,
    // 성공하면 상세 정보를 다시 불러와서 인원 수를 갱신한다
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['gonggu', id] }),
  });
};
```

## 규칙

- 훅 이름: 조회는 `use + 대상` (`useGongguList`), 변경은 `use + 동작 + 대상` (`useCreateGonggu`).
- queryKey는 `['gonggu']`, `['gonggu', id]`, `['notifications']`처럼 도메인 이름부터 시작한다.
- 응답 타입은 반드시 `src/types/`에 정의한다. `any` 금지.
- 백엔드 API 명세가 아직 없으면 타입과 함수만 만들고, 사용자에게 "명세 확인 필요"라고 알린다.
- 에러 메시지는 화면에서 사용자에게 보여 줄 수 있게 한국어로 정리한다.
