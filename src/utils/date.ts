const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;
const pad2 = (n: number) => String(n).padStart(2, '0');

// '2026-11-22T18:00:00+09:00' → '11.22(토) 18:00'
export const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  return `${d.getMonth() + 1}.${d.getDate()}(${WEEKDAYS[d.getDay()]}) ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};

// '2026-11-22T12:18:00+09:00' → '11.22 12:18'
export const formatShortDateTime = (iso: string) => {
  const d = new Date(iso);
  return `${d.getMonth() + 1}.${d.getDate()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};

// '2026-11-24T17:00:00+09:00' → '11.24(월)'
export const formatDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getMonth() + 1}.${d.getDate()}(${WEEKDAYS[d.getDay()]})`;
};

// '2026-11-24T17:00:00+09:00' → '17:00'
export const formatTime = (iso: string) => {
  const d = new Date(iso);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};

// 남은 시간(ms) → '05:42:18' (24시간이 넘으면 '29:42:18'처럼 시간이 늘어난다, 0 미만은 00:00:00)
export const formatRemaining = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
};

// 날짜('2026-11-24') + 시각('17:00') → ISO 문자열 (기기 시간대 기준). 형식이 틀리면 null
export const toIsoFromDateAndTime = (date: string, time: string) => {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
  const tm = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!dm || !tm) return null;
  const [, y, mo, d] = dm.map(Number);
  const [, h, mi] = tm.map(Number);
  if (h > 23 || mi > 59) return null;
  const result = new Date(y, mo - 1, d, h, mi);
  // 2월 30일처럼 없는 날짜는 다른 날로 넘어가므로 걸러 낸다
  if (result.getMonth() !== mo - 1 || result.getDate() !== d) return null;
  return result.toISOString();
};

// ISO → '2026-11-24' (입력창 기본값용)
export const toDateInput = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};
