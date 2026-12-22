# MOGU-front

같은 학교 구성원끼리 물건을 함께 사서 상품 가격과 배송비를 나누는 **공동구매(공구) 앱 MOGU(모구)**의 프론트엔드.
개발 기간: 2026-12-10 ~ 2027-01-31 (백엔드 연동·QA까지 포함)

Expo가 넣어 둔 에이전트용 안내도 함께 따른다: @AGENTS.md

## 기술 스택

- React Native + Expo (Expo Router, 화면 폴더는 `src/app`)
- TypeScript
- NativeWind (Tailwind 클래스로 스타일)
- ESLint + Prettier, 패키지 관리는 npm

## 자주 쓰는 명령어

```bash
npx expo start            # 개발 서버 실행
npx expo start --tunnel ngrok   # 휴대폰이 같은 와이파이로 연결 안 될 때
npm run lint              # 코드 규칙 검사
npx tsc --noEmit          # 타입 검사
```

작업을 끝냈다고 말하기 전에 `npm run lint`와 `npx tsc --noEmit`이 통과하는지 확인한다.

## 폴더 구조

```
src/
  app/          # 화면 (파일 이름 = 주소)
  components/   # common/ 공통, gonggu/ 공구 전용
  hooks/        # api/ 서버 통신 훅
  api/          # axios 인스턴스, API 함수
  types/        # 타입 정의
  constants/    # 색상, 테마, 상수
  utils/        # 가격 계산 등 순수 함수
```

## 코드 규칙

- 파일 이름은 기존 템플릿처럼 **kebab-case** (`gonggu-card.tsx`), 컴포넌트 이름은 **PascalCase** (`GongguCard`).
- 스타일은 NativeWind `className`과 테마 색을 쓴다. 색 코드(`#xxxxxx`)를 직접 쓰지 않는다.
- 화면·컴포넌트에서 axios를 직접 부르지 않는다. 서버 데이터는 `src/hooks/api`의 훅으로만 가져온다.
- `any` 타입을 쓰지 않는다. 응답 타입은 `src/types`에 정의한다.
- 화면은 로딩 / 에러 / 빈 목록 상태를 모두 처리한다.
- `.env`는 읽거나 커밋하지 않는다. 서버 주소는 `EXPO_PUBLIC_API_URL`로 쓴다.

## 서비스 용어

- **ALL**: 로그인한 모든 사용자 / **개설자**: 공구를 만든 사람 / **참여자**: 공구에 참여한 사람
- 공구 진행 상태: `모집중 → 모집완료 → 입금완료 → 주문완료 → 배송중 → 나눔 완료`, 그리고 `모집실패`, `취소`
- 기능명세서 그룹: user, 공구, 참여·입금, 수령, 알림, 공지
- 기능명세서의 `[추측]`은 임의로 채운 부분(구현하되 PR에 적기), `[미정]`은 정해야 하는 부분(**구현 전에 사용자에게 묻기**), `보류`는 작업하지 않는다.

## Git 규칙

- 모든 작업은 `develop`에서 분기한다. 브랜치명: `feat/기능명`, `fix/기능명`
- 커밋 메시지: `타입: 작업 내용` (feat, fix, refactor, style, design, chore, docs, test, rename, remove)
- PR은 `develop`으로만, 제목은 `[타입] 작업 내용`. 모든 팀원 Approve 후 머지.
- `git push`, PR 생성은 실행 전에 사용자에게 확인받는다.

## 스킬

| 이럴 때 | 스킬 |
| --- | --- |
| 기능 하나를 이슈부터 PR까지 진행 | `mogu-orchestrator` |
| 이슈 읽고 할 일 정리 | `mogu-issue-analysis` |
| 화면 만들기 | `mogu-feature-dev` |
| 재사용 컴포넌트 만들기 | `mogu-component-dev` |
| 백엔드 API 연동 | `mogu-api-hook` |
| 커밋 | `mogu-git-commit` |
| PR 올리기 | `mogu-git-pr` |
| PR 리뷰 / 리뷰 반영 | `mogu-pr-review` |

커밋이나 PR 전에 검토가 필요하면 `mogu-code-reviewer` 에이전트를 쓴다.