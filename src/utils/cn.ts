// className 여러 개를 이어 붙인다. false/undefined/빈 문자열은 빼고 합친다
// 예: cn('p-4', isActive && 'bg-primary') → 'p-4 bg-primary'
export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ');
