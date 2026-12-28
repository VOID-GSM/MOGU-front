import { useColorScheme } from 'nativewind';

import { palettes, type Palette } from '@/constants/colors';

/**
 * 현재 라이트/다크에 맞는 색 값을 돌려준다.
 * className을 쓸 수 없는 곳(아이콘 color, placeholderTextColor, Switch 등)에서만 쓴다.
 */
export function useThemeColors(): Palette {
  const { colorScheme } = useColorScheme();
  return palettes[colorScheme === 'dark' ? 'dark' : 'light'];
}
