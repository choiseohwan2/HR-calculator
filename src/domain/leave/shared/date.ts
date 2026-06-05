// 날짜 관련 공통 헬퍼. 모든 파트가 공유한다.

/** 문자열 날짜를 자정 기준 Date로 변환한다. */
export const toDate = (value: string): Date => {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
};

/**
 * 입사일~기준일의 계속근로개월 수.
 * 연/월 차이로 계산하되, 기준일의 일(day)이 입사일의 일보다 빠르면 1을 뺀다.
 */
export const getServiceMonths = (joinDate: Date, baseDate: Date): number => {
  let months =
    (baseDate.getFullYear() - joinDate.getFullYear()) * 12 +
    (baseDate.getMonth() - joinDate.getMonth());

  if (baseDate.getDate() < joinDate.getDate()) {
    months -= 1;
  }

  return Math.max(months, 0);
};

/** 두 날짜 사이의 일수(end - start). 음수가 되면 0으로 보정한다. */
export const diffDays = (start: Date, end: Date): number => {
  const ms = end.getTime() - start.getTime();
  return Math.max(Math.round(ms / (1000 * 60 * 60 * 24)), 0);
};

/** year년 기준 회계연도 시작일(월/일 지정). month는 1~12. */
export const fiscalYearStartOf = (
  year: number,
  month: number,
  day: number,
): Date => {
  const date = new Date(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return date;
};
