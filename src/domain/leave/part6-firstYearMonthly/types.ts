import { BaseResult } from "../shared/types";

export type FirstYearMonthlyInput = {
  /** 1년 미만 구간 월차 발생일수(개근 가정 최대 11). */
  monthlyGeneratedDays: number;
  /** 입사 1년 내 사용한 월차 일수. */
  monthlyUsedDays: number;
  /** 1년차 출근율 80% 충족 여부(1년 시점 연차 15일 발생 요건). */
  attendanceMet: boolean;
  /** 1년(365일)을 초과해 근무했는지 여부. 정확히 365일만 근무 후 퇴직 시 15일은 미발생. */
  workedBeyondOneYear: boolean;
};

export type FirstYearMonthlyResult = BaseResult & {
  monthlyGeneratedDays: number;
  monthlyUsedDays: number;
  /** 미사용 월차 잔여. */
  monthlyRemainingDays: number;
  /** 1년 시점 발생 연차(15일 또는 0). */
  annualLeaveDays: number;
  /** 1년 시점 총 보유 휴가(월차 잔여 + 연차). 현행 해석 기준. */
  totalAvailableDays: number;
  /** 참고: 구 행정해석(월차를 연차에서 공제)으로 계산했을 때의 보유 일수. */
  legacyDeductedDays: number;
};
