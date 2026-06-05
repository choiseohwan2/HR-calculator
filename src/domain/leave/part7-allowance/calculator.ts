import { AllowanceInput, AllowanceResult } from "./types";

const round = (value: number): number => Math.round(value);

const empty = (reason: string): AllowanceResult => ({
  isEligible: false,
  hourlyOrdinaryWage: 0,
  dailyOrdinaryWage: 0,
  totalAllowance: 0,
  reason,
  detailMessages: [],
});

/**
 * Part 7. 연차 미사용수당 계산.
 *
 * - 시간급 통상임금 = 월 통상임금 / 월 소정근로시간(보통 209시간).
 * - 1일 통상임금 = 시간급 통상임금 × 1일 소정근로시간(보통 8시간).
 * - 미사용수당 = 미사용 일수 × 1일 통상임금.
 *
 * 가정: 통상임금 산정 기준 시간을 209시간으로 본다(주 40시간 + 주휴 기준).
 */
export const calculateAllowance = (
  input: AllowanceInput,
): AllowanceResult => {
  const {
    unusedLeaveDays,
    monthlyOrdinaryWage,
    monthlyWorkingHours,
    dailyWorkingHours,
  } = input;

  if (monthlyWorkingHours <= 0) {
    return empty("월 소정근로시간(예: 209시간)을 입력해야 합니다.");
  }
  if (monthlyOrdinaryWage <= 0) {
    return empty("월 통상임금을 입력해야 합니다.");
  }

  const hourlyOrdinaryWage = round(monthlyOrdinaryWage / monthlyWorkingHours);
  const dailyOrdinaryWage = round(hourlyOrdinaryWage * dailyWorkingHours);
  const totalAllowance = round(dailyOrdinaryWage * unusedLeaveDays);

  return {
    isEligible: true,
    hourlyOrdinaryWage,
    dailyOrdinaryWage,
    totalAllowance,
    reason: "계산 완료",
    detailMessages: [
      `시간급 통상임금 = ${monthlyOrdinaryWage.toLocaleString()}원 / ${monthlyWorkingHours}시간 = ${hourlyOrdinaryWage.toLocaleString()}원.`,
      `1일 통상임금 = ${hourlyOrdinaryWage.toLocaleString()}원 × ${dailyWorkingHours}시간 = ${dailyOrdinaryWage.toLocaleString()}원.`,
      `미사용수당 = ${dailyOrdinaryWage.toLocaleString()}원 × ${unusedLeaveDays}일 = ${totalAllowance.toLocaleString()}원.`,
    ],
  };
};
