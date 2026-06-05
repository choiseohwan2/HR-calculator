import { BaseResult } from "../shared/types";

export type DeemedAttendanceInput = {
  /** 연간 소정근로일수. */
  annualWorkingDays: number;
  /** 실제 출근일수. */
  actualAttendanceDays: number;
  /** 출산전후휴가 일수(출근 간주). */
  maternityLeaveDays: number;
  /** 육아휴직 일수(출근 간주). */
  parentalLeaveDays: number;
  /** 업무상 재해(산재) 요양 일수(출근 간주). */
  industrialAccidentDays: number;
  /** 결근일수(출근율 분자에서 제외). */
  absentDays: number;
};

export type DeemedAttendanceResult = BaseResult & {
  /** 출근 간주 합계(출산휴가+육아휴직+산재). */
  deemedDays: number;
  /** 출근율(%). */
  attendanceRate: number;
  /** 80% 이상 충족 여부. */
  meetsEightyPercent: boolean;
};
