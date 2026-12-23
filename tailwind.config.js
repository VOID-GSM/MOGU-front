/** @type {import('tailwindcss').Config} */

// 색 역할 이름 목록 — 실제 색 값(라이트/다크)은 src/constants/colors.ts 에서 CSS 변수로 넣는다
// (루트 레이아웃 src/app/_layout.tsx 에서 themeVars 를 적용)
const colorRoles = [
  'primary',
  'primary-pressed',
  'lavender',
  'surface',
  'ink',
  'secondary',
  'muted',
  'border',
  'gray',
  'green',
  'green-bg',
  'orange',
  'orange-bg',
  'disabled',
  'background',
  'on-primary',
  'accent-text',
  'toast',
  'toast-text',
  'toast-icon',
  'danger',
  'danger-bg',
];

// 'primary' → 'rgb(var(--color-primary) / <alpha-value>)' : bg-primary/50 처럼 투명도도 쓸 수 있다
const colors = Object.fromEntries(
  colorRoles.map((role) => [role, `rgb(var(--color-${role}) / <alpha-value>)`]),
);

module.exports = {
  // Tailwind 클래스를 찾을 파일 위치
  // src 폴더 안의 모든 js/jsx/ts/tsx 파일에서 className을 읽는다
  content: ['./src/**/*.{js,jsx,ts,tsx}'],

  // NativeWind가 React Native에 맞게 Tailwind를 바꿔 주는 설정
  presets: [require('nativewind/preset')],

  // 다크 모드 방식: 'class'로 해야 웹에서 에러가 나지 않는다
  darkMode: 'class',

  theme: {
    extend: {
      // MOGU 테마 색 (디자인 토큰 color/* 역할과 1:1)
      colors: {
        ...colors,
        // 모달·시트 뒤 딤 (투명도가 값에 포함돼 있어 그대로 쓴다)
        scrim: 'var(--color-scrim)',
      },
      // 타이포 토큰 (디자인 theme/tokens.ts 의 type)
      fontSize: {
        display: ['30px', { lineHeight: '38px', fontWeight: '800', letterSpacing: '-0.6px' }],
        title: ['22px', { lineHeight: '30px', fontWeight: '700', letterSpacing: '-0.4px' }],
        h2: ['18px', { lineHeight: '26px', fontWeight: '700', letterSpacing: '-0.3px' }],
        h3: ['15px', { lineHeight: '22px', fontWeight: '700' }],
        body: ['14px', { lineHeight: '21px', fontWeight: '400' }],
        'body-strong': ['14px', { lineHeight: '21px', fontWeight: '600' }],
        label: ['13px', { lineHeight: '18px', fontWeight: '600' }],
        caption: ['12px', { lineHeight: '17px', fontWeight: '400' }],
        micro: ['11px', { lineHeight: '15px', fontWeight: '600' }],
        price: ['22px', { lineHeight: '28px', fontWeight: '800', letterSpacing: '-0.4px' }],
      },
      // 모서리 토큰(radius.sm 12 / md 16)은 기본 rounded-xl / rounded-2xl 을 쓴다
    },
  },
  plugins: [],
};
