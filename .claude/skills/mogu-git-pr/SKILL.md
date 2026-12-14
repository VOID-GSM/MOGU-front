---
name: mogu-git-pr
description: MOGU 작업 브랜치를 push하고 develop으로 PR을 만들 때 사용. "PR 올려줘", "PR 만들어줘" 같은 요청에 쓴다.
---

# PR 생성

## Git Flow

- `master`: 라이브 앱으로 출시되는 최종 브랜치
- `develop`: 다음 출시 버전을 대비하여 개발하는 브랜치
- `feat`: 추가 기능 개발 브랜치
- `fix`: 오류 수정 브랜치
- `release`: 다음 버전 출시를 준비하는 브랜치
- `hotfix`: `master`에서 발생한 버그를 수정하는 브랜치

모든 작업은 `develop`에서 분기하고, **PR은 `develop`으로만** 만든다. (hotfix만 예외)
브랜치명은 `타입/기능명` (예: `feat/mypage`, `fix/login-error`).

## 진행 순서

1. 최신 develop 반영 확인
   ```bash
   git fetch origin                 # 원격 저장소 최신 정보 가져오기
   git merge origin/develop         # 내 브랜치에 최신 develop 합치기
   ```
   충돌이 나면 멈추고 사용자와 같이 해결한다.
2. push (실행 전 사용자 확인)
   ```bash
   git push -u origin feat/기능명     # 내 브랜치를 GitHub에 올리기
   ```
3. PR 생성 (실행 전 사용자 확인)
   ```bash
   gh pr create --base develop --title "[feat] 작업 내용" --body-file pr-body.md
   ```
   > Windows에서 `gh`를 못 찾으면 `"C:\Program Files\GitHub CLI\gh.exe"`로 실행한다.

## PR 제목

`[타입] 작업 내용` — 예: `[feat] 메인 화면 작업`, `[fix] 로그인 오류 수정`

## PR 본문 템플릿

```
## ❓ 개요
> 개요를 작성해 주세요.

## #️⃣ 연관된 이슈
> 연관된 이슈를 작성해 주세요.

## 📝 작업 내용
- 이번 PR에서 한 작업 내용을 작성해 주세요.

## 📄 리뷰 요청사항
> 리뷰어가 주의 깊게 봐줬으면 하는 부분을 작성해 주세요.

## 📸 스크린샷/영상 (선택)
```

- 기능명세서의 `[추측]`으로 구현한 부분이 있으면 **리뷰 요청사항**에 적는다.
- 임시로 만든 `pr-body.md`는 PR 생성 후 지운다.

## 머지 규칙

- 코멘트를 모두 반영한 뒤 머지한다. (반영하지 않으면 이유를 답글로 쓰고 resolve)
- 모든 팀원의 Approve를 받은 뒤 머지한다.
