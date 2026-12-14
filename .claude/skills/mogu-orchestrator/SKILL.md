---
name: mogu-orchestrator
description: MOGU 작업을 처음부터 끝까지 진행할 때 사용. "이슈 #N 작업해줘", "공구 상세 화면 만들어줘"처럼 기능 단위 작업을 맡기면 이슈 분석 → 브랜치 → 구현 → 커밋 → PR 순서로 다른 mogu 스킬을 차례로 불러 진행한다.
---

# MOGU 오케스트레이터

기능 하나를 끝까지 진행하는 순서를 정한 스킬이다. 각 단계는 해당 스킬의 규칙을 그대로 따른다.

## 진행 순서

1. **이슈 분석** → `mogu-issue-analysis`
   - 이슈 번호가 있으면 이슈부터 읽는다. 없으면 사용자 요청을 이슈처럼 정리한다.
   - 기능명세서의 `[미정]` 항목이 걸려 있으면 **여기서 멈추고 사용자에게 물어본다.**
2. **브랜치 만들기**
   - 항상 `develop`에서 분기한다.
     ```bash
     git checkout develop          # develop 브랜치로 이동
     git pull origin develop       # 최신 develop 받아오기
     git checkout -b feat/기능명    # 새 작업 브랜치를 만들고 이동
     ```
   - 브랜치명은 `타입/기능명`
     - 기능 개발: `feat/기능명` (예: `feat/gonggu-detail`, `feat/mypage`)
     - 오류 수정: `fix/기능명` (예: `fix/login-error`)
3. **구현**
   - 화면 단위 작업 → `mogu-feature-dev`
   - 재사용 컴포넌트 → `mogu-component-dev`
   - 서버 통신 → `mogu-api-hook`
4. **확인**
   ```bash
   npm run lint        # 코드 규칙 검사
   npx tsc --noEmit    # 타입 에러 검사 (파일은 만들지 않음)
   ```
   에러가 있으면 고치고 다음 단계로 간다.
5. **커밋** → `mogu-git-commit` (작업 단위로 나눠서 커밋)
6. **PR** → `mogu-git-pr` (`develop` 대상)

## 규칙

- 단계를 건너뛰지 않는다. 각 단계가 끝나면 무엇을 했는지 한 줄로 알린다.
- `git push`와 PR 생성은 실행 전에 사용자에게 확인받는다.
- 사용자가 초보 개발자일 수 있으므로, Git 명령어를 실행할 때는 그 명령이 무엇을 하는지 한 줄로 설명한다.
