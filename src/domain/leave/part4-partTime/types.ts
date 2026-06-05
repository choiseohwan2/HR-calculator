import { BaseResult } from "../shared/types";

export type PartTimeInput = {
  /** 통상근로자의 4주 소정근로시간(또는 동일 기준의 주 소정근로시간). */
  ordinaryWeeklyHours: number;
  /** 단시간근로자의 4주 소정근로시간(또는 동일 기준의 주 소정근로시간). */
  partTimeWeeklyHours: number;
  /** 비교 대상 통상근로자의 연차일수(보통 15일). */
  ordinaryAnnualLeaveDays: number;
  /** 통상근로자 1일 소정근로시간(보통 8시간). */
  dailyWorkingHours: number;
};

export type PartTimeResult = BaseResult & {
  /** 비례연차(시간 단위). */
  proratedLeaveHours: number;
  /** 일 환산(시간 ÷ 1일 소정근로시간). 참고용. */
  proratedLeaveDays: number;
  ratio: number;
};
