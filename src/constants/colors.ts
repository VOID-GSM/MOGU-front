import { vars } from 'nativewind';

/**
 * MOGU 색상 토큰 (디자인 카탈로그 theme/tokens.ts 기준)
 * - 색 코드(#xxxxxx)는 이 파일에만 둔다. 화면·컴포넌트에서는 className(bg-primary 등)이나
 *   useThemeColors() 로만 색을 쓴다.
 * - 라이트/다크 값은 Figma "테마 / 라이트·다크 팔레트" 기준
 */
export type ColorRole =
  | 'primary'
  | 'primaryPressed'
  | 'lavender'
  | 'surface' // 카드·시트 면 (디자인의 'white' 역할)
  | 'ink'
  | 'secondary'
  | 'muted'
  | 'border'
  | 'gray' // 입력창·보조 버튼 면
  | 'green'
  | 'greenBg'
  | 'orange'
  | 'orangeBg'
  | 'disabled'
  | 'background'
  | 'onPrimary'
  | 'accentText'
  | 'toast'
  | 'toastText'
  | 'toastIcon'
  | 'danger'
  | 'dangerBg';

export type Palette = Record<ColorRole, string> & { scrim: string };

export const lightPalette: Palette = {
  primary: '#6C4CF6',
  primaryPressed: '#5A3BE0',
  lavender: '#F1EEFF',
  surface: '#FFFFFF',
  ink: '#211D33',
  secondary: '#706C80',
  muted: '#777184',
  border: '#E6E5F0',
  gray: '#F6F5F8',
  green: '#197A54',
  greenBg: '#EAF7F0',
  orange: '#A6580A',
  orangeBg: '#FFF3E5',
  disabled: '#807C8C',
  background: '#FFFFFF',
  onPrimary: '#FFFFFF',
  accentText: '#6C4CF6',
  toast: '#211D33',
  toastText: '#F4F2FF',
  toastIcon: '#BAABFF',
  danger: '#B33D54',
  dangerBg: '#FFF0F3',
  scrim: 'rgba(17,21,34,0.48)',
};

export const darkPalette: Palette = {
  primary: '#6C4CF6',
  primaryPressed: '#7B5EF8',
  lavender: '#28223F',
  surface: '#1B1F2F',
  ink: '#F4F2FF',
  secondary: '#C5C2D7',
  muted: '#AAA6BC',
  border: '#3A3B50',
  gray: '#22263A',
  green: '#73DEB3',
  greenBg: '#17372E',
  orange: '#FFC078',
  orangeBg: '#392C23',
  disabled: '#9D9AB0',
  background: '#111522',
  onPrimary: '#FFFFFF',
  accentText: '#BAABFF',
  toast: '#353044',
  toastText: '#F4F2FF',
  toastIcon: '#BAABFF',
  danger: '#FF9DB0',
  dangerBg: '#3C2330',
  scrim: 'rgba(5,6,10,0.72)',
};

export const palettes = { light: lightPalette, dark: darkPalette } as const;

// greenBg → green-bg 처럼 CSS 변수 이름으로 바꾼다
const toKebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

// '#6C4CF6' → '108 76 246' (tailwind의 rgb(var(--x) / <alpha-value>) 형식에 맞춘다)
const hexToRgbChannels = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

// 팔레트 → { '--color-primary': '108 76 246', ..., '--color-scrim': 'rgba(...)' }
export const toCssVariables = (p: Palette) =>
  Object.fromEntries(
    Object.entries(p).map(([role, value]) => [
      `--color-${toKebab(role)}`,
      value.startsWith('#') ? hexToRgbChannels(value) : value,
    ]),
  );

// 루트 레이아웃에서 style로 넣으면 하위 className 색이 라이트/다크에 맞게 바뀐다
export const themeVars = {
  light: vars(toCssVariables(lightPalette)),
  dark: vars(toCssVariables(darkPalette)),
} as const;
