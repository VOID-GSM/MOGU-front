import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import type { TextColor } from '@/components/common/AppText';
import type { ColorRole } from '@/constants/colors';
import type { Tone } from '@/constants/tone';
import { useThemeColors } from '@/hooks/useThemeColors';

import AppText from './AppText';
import Card from './Card';

type NoticeTone = Tone | 'lavender';

interface NoticeProps {
  title: string; // 굵은 제목
  body?: string; // 설명
  tone?: NoticeTone; // 기본 lavender
  icon?: ComponentProps<typeof Ionicons>['name'];
}

// 제목 색: neutral 은 ink, lavender/primary 는 accentText
const titleColor: Record<NoticeTone, TextColor & ColorRole> = {
  lavender: 'accentText',
  primary: 'accentText',
  green: 'green',
  orange: 'orange',
  danger: 'danger',
  neutral: 'ink',
};

// 공지 배너 / 안내 박스 — 아이콘 + 굵은 제목 + 본문
export default function Notice({ title, body, tone = 'lavender', icon }: NoticeProps) {
  const colors = useThemeColors();
  const fg = titleColor[tone];
  return (
    <Card tone={tone} pad={14} className="gap-1">
      <View className="flex-row items-center gap-1.5">
        {icon && <Ionicons name={icon} size={15} color={colors[fg]} />}
        <AppText variant="label" color={fg} weight="700" className="flex-1">
          {title}
        </AppText>
      </View>
      {body ? (
        <AppText variant="caption" color="secondary">
          {body}
        </AppText>
      ) : null}
    </Card>
  );
}
