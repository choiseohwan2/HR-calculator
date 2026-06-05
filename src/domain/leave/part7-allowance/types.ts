import { BaseResult } from "../shared/types";

export type AllowanceInput = {
  /** 미사용 연차 일수. */
  unusedLeaveDays: number;
  /** 월 통상임금(원). */
  monthlyOrdinaryWage: number;
  /** 월 소정근로시간(통상임금 산정 기준, 보통 209시간). */
  monthlyWorkingHours: number;
  /** 1일 소정근로시간(보통 8시간). */
  dailyWorkingHours: number;
};

export type AllowanceResult = BaseResult & {
  /** 시간급 통상임금(원). */
  hourlyOrdinaryWage: number;
  /** 1일 통상임금(원). */
  dailyOrdinaryWage: number;
  /** 미사용수당 총액(원). */
  totalAllowance: number;
};
