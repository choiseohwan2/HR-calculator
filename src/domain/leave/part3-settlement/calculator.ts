import { toDate, getServiceMonths } from "../shared/date";
import { checkEligibility, annualLeaveForYears } from "../shared/eligibility";
import { SettlementInput, SettlementResult } from "./types";

const empty = (reason: string, detailMessages: string[] = []): SettlementResult => ({
  isEligible: false,
  serviceMonths: 0,
  serviceYears: 0,
  monthlyLeaveDays: 0,
  annualLeaveDays: 0,
  totalGeneratedDays: 0,
  usedLeaveDays: 0,
  remainingLeaveDays: 0,
  reason,
  detailMessages,
});

/**
 * Part 3. 퇴사자 연차정산(입사일 기준 누적 발생연차 정산).
 *
 * 표준 모델(가정, 출근율 80% 이상):
 * - 1년 미만 월차: 매월 개근 시 1일, 최대 11일.
 * - 매 1년 만근마다 그 해 연차 발생(1·2년차 15일, 3년차부터 가산, 최대 25일).
 *   "1년 근로를 마친 다음 날" 발생하므로 정확히 1년만 근무하면 그 해 15일은 미발생.
 * - 입사일 기준 총 발생연차 - 사용연차 = 미사용 잔여(수당 대상).
 * - 회계연도 부여 사업장도 퇴사 시점에는 입사일 기준 일수가 하한이다.
 */
export const calculateSettlement = (
  input: SettlementInput,
): SettlementResult => {
  const {
    joinDate,
    leaveDate,
    grantBasis,
    employeeCount,
    weeklyWorkingHours,
    attendanceRate,
    usedLeaveDays,
  } = input;

  if (!joinDate || !leaveDate) {
    return empty("입사일과 퇴사일을 입력해야 합니다.");
  }

  const join = toDate(joinDate);
  const leave = toDate(leaveDate);

  if (leave < join) {
    return empty("퇴사일은 입사일보다 빠를 수 없습니다.");
  }

  const eligibility = checkEligibility({ employeeCount, weeklyWorkingHours });
  if (!eligibility.eligible) {
    return empty(eligibility.reason, eligibility.detailMessages);
  }

  const detailMessages: string[] = [];

  if (attendanceRate < 80) {
    detailMessages.push(
      "출근율이 80% 미만입니다. 만근(80% 이상) 가정으로 연차를 산정하므로 실제와 다를 수 있습니다.",
    );
  }
  if (grantBasis === "fiscal") {
    detailMessages.push(
      "회계연도 기준으로 부여받았더라도 퇴사 시에는 입사일 기준 발생일수가 하한이므로, 본 결과(입사일 기준)와 비교해 부족분을 정산해야 합니다.",
    );
  }

  const serviceMonths = getServiceMonths(join, leave);
  const serviceYears = Math.floor(serviceMonths / 12);

  // 1년 미만 월차(개근 가정, 최대 11일)
  const monthlyLeaveDays = Math.min(serviceMonths, 11);

  // 매 1년 만근마다 발생한 연차 누적
  let annualLeaveDays = 0;
  for (let year = 1; year <= serviceYears; year += 1) {
    annualLeaveDays += annualLeaveForYears(year);
  }

  detailMessages.push(
    `계속근로 ${serviceMonths}개월(${serviceYears}년) 기준으로 정산했습니다.`,
  );
  detailMessages.push(
    `1년 미만 월차 ${monthlyLeaveDays}일 + 연차 누적 ${annualLeaveDays}일이 발생했습니다.`,
  );

  const totalGeneratedDays = monthlyLeaveDays + annualLeaveDays;
  const remainingLeaveDays = Math.max(totalGeneratedDays - usedLeaveDays, 0);

  if (remainingLeaveDays > 0) {
    detailMessages.push(
      `미사용 잔여 ${remainingLeaveDays}일은 Part 7(미사용수당)에서 통상임금으로 환산해 정산할 수 있습니다.`,
    );
  }

  return {
    isEligible: true,
    serviceMonths,
    serviceYears,
    monthlyLeaveDays,
    annualLeaveDays,
    totalGeneratedDays,
    usedLeaveDays,
    remainingLeaveDays,
    reason: "정산 완료",
    detailMessages,
  };
};
