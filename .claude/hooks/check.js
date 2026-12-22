// Claude가 작업을 끝내려고 할 때 실행되는 훅
// 타입 검사(tsc)와 코드 규칙 검사(eslint)를 돌려서
// 에러가 있으면 Claude에게 알려 주고 고치게 만든다

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// npm 안내 문구(npm notice)는 에러가 아니니까 빼고 돌려준다
const clean = (error) =>
  `${error.stdout || ''}${error.stderr || ''}`
    .split('\n')
    .filter((line) => !line.startsWith('npm notice'))
    .join('\n')
    .trim();

let input = '';

// Claude Code가 보내는 정보(JSON)를 읽는다
process.stdin.on('data', (chunk) => {
  input += chunk;
});

process.stdin.on('end', () => {
  let data = {};
  try {
    data = JSON.parse(input);
  } catch (error) {
    // 정보를 못 읽어도 검사는 계속한다
  }

  // 이미 한 번 검사 때문에 다시 작업 중이면 또 막지 않는다 (무한 반복 방지)
  if (data.stop_hook_active) {
    process.exit(0);
  }

  const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const errors = [];

  // 1. 타입 검사: tsconfig.json이 있을 때만, 파일은 만들지 않고 에러만 확인한다
  if (fs.existsSync(path.join(projectDir, 'tsconfig.json'))) {
    try {
      execSync('npx --no-install tsc --noEmit', { cwd: projectDir, stdio: 'pipe' });
    } catch (error) {
      const output = clean(error);
      // tsc가 설치돼 있지 않은 경우는 건너뛴다
      if (output && !output.includes('could not determine executable')) {
        errors.push(`[타입 에러]\n${output}`);
      }
    }
  }

  // 2. 코드 규칙 검사: ESLint 설정 파일이 있을 때만 실행한다
  const eslintConfigs = ['eslint.config.js', 'eslint.config.mjs', '.eslintrc.js'];
  const hasEslintConfig = eslintConfigs.some((file) => fs.existsSync(path.join(projectDir, file)));
  if (hasEslintConfig) {
    try {
      execSync('npx --no-install eslint src', { cwd: projectDir, stdio: 'pipe' });
    } catch (error) {
      const output = clean(error);
      if (output) {
        errors.push(`[ESLint 에러]\n${output}`);
      }
    }
  }

  // 에러가 있으면 exit code 2로 끝낸다 → Claude가 이 메시지를 보고 고친다
  if (errors.length > 0) {
    const message = `작업을 끝내기 전에 아래 에러를 고쳐 주세요.\n\n${errors.join('\n\n')}`;
    process.stderr.write(message.slice(0, 8000));
    process.exit(2);
  }

  process.exit(0);
});