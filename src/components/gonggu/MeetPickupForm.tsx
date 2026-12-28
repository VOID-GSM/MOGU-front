import { useState } from 'react';

import Button from '@/components/common/Button';
import Field from '@/components/common/Field';
import Header from '@/components/common/Header';
import Notice from '@/components/common/Notice';
import PageTitle from '@/components/common/PageTitle';
import Screen from '@/components/common/Screen';
import type { PickupInfo, UpdateMeetPickupRequest } from '@/types/participation';
import { formatTime, toDateInput, toIsoFromDateAndTime } from '@/utils/date';

interface MeetPickupFormProps {
  meet: PickupInfo | null; // 지금 저장된 대면 수령 안내 (없으면 빈 칸으로 시작)
  locker: PickupInfo | null; // 비대면 보관함 안내 (참고용으로 보여 준다)
  submitting: boolean;
  submitError: string | null;
  onSubmit: (body: UpdateMeetPickupRequest) => void;
}

// 입력값 검사: 문제가 있으면 에러 문구, 없으면 요청 바디
type ValidateResult = { error: string } | { body: UpdateMeetPickupRequest };

const validate = (place: string, date: string, start: string, end: string): ValidateResult => {
  if (!place.trim()) return { error: '수령 장소를 입력해 주세요.' };
  const startAt = toIsoFromDateAndTime(date, start);
  const endAt = toIsoFromDateAndTime(date, end);
  if (!startAt || !endAt) {
    return { error: '날짜는 2026-11-24, 시간은 17:00 형식으로 입력해 주세요.' };
  }
  if (Date.parse(endAt) <= Date.parse(startAt)) {
    return { error: '끝나는 시간은 시작 시간보다 늦어야 해요.' };
  }
  return { body: { place: place.trim(), startAt, endAt } };
};

/**
 * M16 대면 수령 장소·시간 설정 (개설자)
 * TODO: 날짜·시간 선택기(@react-native-community/datetimepicker 등)를 쓰기로 하면 텍스트 입력을 바꾼다.
 */
export default function MeetPickupForm({
  meet,
  locker,
  submitting,
  submitError,
  onSubmit,
}: MeetPickupFormProps) {
  const [place, setPlace] = useState(meet?.place ?? '');
  const [date, setDate] = useState(meet?.startAt ? toDateInput(meet.startAt) : '');
  const [start, setStart] = useState(meet?.startAt ? formatTime(meet.startAt) : '');
  const [end, setEnd] = useState(meet ? formatTime(meet.endAt) : '');
  const [touched, setTouched] = useState(false); // 저장을 한 번 눌러야 에러를 보여 준다

  const result = validate(place, date, start, end);
  const error = submitError ?? (touched && 'error' in result ? result.error : undefined);

  const submit = () => {
    setTouched(true);
    if ('body' in result) onSubmit(result.body);
  };

  return (
    <Screen
      header={<Header title="대면 수령 설정" />}
      footer={
        <Button label="저장하고 수령 체크리스트 보기" onPress={submit} loading={submitting} />
      }
    >
      <PageTitle
        title="함께 만날 장소와 시간"
        desc="대면 수령을 선택한 참여자에게 안내할 내용이에요."
      />
      <Field
        label="수령 장소"
        value={place}
        onChangeText={setPlace}
        placeholder="중앙도서관 1층 로비"
        maxLength={50}
      />
      <Field
        label="수령 날짜"
        value={date}
        onChangeText={setDate}
        placeholder="2026-11-24"
        keyboardType="numbers-and-punctuation"
        maxLength={10}
      />
      <Field
        label="시작 시간"
        value={start}
        onChangeText={setStart}
        placeholder="17:00"
        keyboardType="numbers-and-punctuation"
        maxLength={5}
      />
      <Field
        label="끝나는 시간"
        value={end}
        onChangeText={setEnd}
        placeholder="18:00"
        keyboardType="numbers-and-punctuation"
        maxLength={5}
        error={error}
      />
      <Notice
        icon="location-outline"
        title="장소·시간 변경 시 공지에 적어 주세요"
        body="참여자에게 도착 정보와 수령 안내가 전달돼요. 수령 여부는 체크리스트에서 확인해요."
      />
      {locker ? (
        <Notice
          tone="neutral"
          icon="cube-outline"
          title="비대면 보관함 안내"
          body={locker.directions ? `${locker.place}\n${locker.directions}` : locker.place}
        />
      ) : null}
    </Screen>
  );
}
