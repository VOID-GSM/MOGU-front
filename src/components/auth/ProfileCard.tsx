import Card from '@/components/common/Card';
import KeyValueRow from '@/components/common/KeyValueRow';
import type { MyInfo } from '@/types/auth';

interface ProfileCardProps {
  info: MyInfo;
}

// A03 DataGSM 에서 가져온 내 정보
export default function ProfileCard({ info }: ProfileCardProps) {
  return (
    <Card className="!gap-2.5">
      <KeyValueRow label="이름" value={info.name} strong />
      <KeyValueRow label="학년 · 반" value={`${info.grade}학년 ${info.classNumber}반`} />
      <KeyValueRow label="학번" value={info.studentNumber} />
    </Card>
  );
}
