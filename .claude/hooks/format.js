// Claude Code가 파일을 수정하거나 만든 직후 실행되는 훅
// 수정된 파일에 Prettier를 자동으로 적용해서 코드 모양을 팀 규칙에 맞춘다

const { execSync } = require('child_process');

let input = '';

// Claude Code가 보내는 정보(JSON)를 읽는다
process.stdin.on('data', (chunk) => {
  input += chunk;
});

process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    // 방금 수정한 파일 경로
    const filePath = data.tool_input && data.tool_input.file_path;

    // 코드 파일일 때만 Prettier 실행
    // --no-install: Prettier가 아직 설치 안 됐으면 다운로드하지 않고 그냥 넘어간다
    if (filePath && /\.(ts|tsx|js|jsx|json|css|md)$/.test(filePath)) {
      execSync(`npx --no-install prettier --write "${filePath}"`, { stdio: 'ignore' });
    }
  } catch (error) {
    // 포맷에 실패해도 작업은 멈추지 않는다
  }
});