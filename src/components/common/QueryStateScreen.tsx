import ErrorState from './ErrorState';
import Header from './Header';
import LoadingState from './LoadingState';
import Screen from './Screen';

interface QueryStateScreenProps {
  title: string; // 헤더 제목
  errorMessage?: string; // 있으면 에러 화면, 없으면 로딩 화면
  onRetry?: () => void;
}

// 데이터를 불러오는 중이거나 실패했을 때 쓰는 화면 (헤더는 그대로 보여 준다)
export default function QueryStateScreen({ title, errorMessage, onRetry }: QueryStateScreenProps) {
  return (
    <Screen header={<Header title={title} center />} scroll={false}>
      {errorMessage ? <ErrorState message={errorMessage} onRetry={onRetry} /> : <LoadingState />}
    </Screen>
  );
}
