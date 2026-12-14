/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tailwind 클래스를 찾을 파일 위치
  // src 폴더 안의 모든 js/jsx/ts/tsx 파일에서 className을 읽는다
  content: ['./src/**/*.{js,jsx,ts,tsx}'],

  // NativeWind가 React Native에 맞게 Tailwind를 바꿔 주는 설정
  presets: [require('nativewind/preset')],

  // 다크 모드 방식: 'class'로 해야 웹에서 에러가 나지 않는다
  // (dark: 로 시작하는 클래스는 다크 모드일 때만 적용된다. 예: dark:bg-gray-900)
  darkMode: 'class',

  theme: {
    extend: {
      // MOGU 테마 색
      // 피그마 디자인 색이 정해지면 아래 색 코드만 바꾸면 된다
      colors: {
        primary: '#FF7A00', // 메인 색 (버튼, 강조) - 임시 색
        'primary-light': '#FFE8D1', // 메인 색의 연한 버전 (배경) - 임시 색
        gray: {
          100: '#F5F5F5', // 아주 연한 배경
          300: '#D4D4D4', // 테두리
          500: '#8A8A8A', // 보조 글자
          900: '#1A1A1A', // 기본 글자
        },
        error: '#E5484D', // 에러 메시지
      },
    },
  },
  plugins: [],
};
