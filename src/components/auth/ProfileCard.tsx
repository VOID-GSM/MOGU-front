import Card from '@/components/common/Card';
import KeyValueRow from '@/components/common/KeyValueRow';
import type { MyInfo } from '@/types/user';

interface ProfileCardProps {
  info: MyInfo;
}

// A03 DataGSM 에서 가져온 내 정보 (교사 계정은 학년·반과 학번이 없어서 이름만 보여 준다)
export default function ProfileCard({ info }: ProfileCardProps) {
  return (
    <Card className="!gap-2.5">
      <KeyValueRow label="이름" value={info.name} strong />
      {info.grade !== null && info.classNum !== null ? (
        <KeyValueRow label="학년 · 반" value={`${info.grade}학년 ${info.classNum}반`} />
      ) : null}
      {info.studentNumber !== null ? (
        <KeyValueRow label="학번" value={String(info.studentNumber)} />
      ) : null}
    </Card>
  );
}
