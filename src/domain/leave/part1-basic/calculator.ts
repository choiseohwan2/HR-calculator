import { toDate, getServiceMonths } from "../shared/date";
import { checkEligibility, annualLeaveForYears } from "../shared/eligibility";
import { BasicLeaveInput, BasicLeaveResult } from "./types";

/** 결과를 동일 형태로 만들기 위한 헬퍼. */
const ineligible = (
  base: Partial<BasicLeaveResult>,
  reason: string,
  detailMessages: string[] = [],
): BasicLeaveResult => ({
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
  ...base,
});

/**
 * Part 1. 기본 연차·월차 계산(입사일 기준, 근로기준법 제60조 일반 기준).
 * - 계속근로 1년 미만: 1개월 개근당 월차 1일(최대 11일).
 * - 1년 이상 & 출근율 80% 이상: 15일 + 장기근속 가산(최대 25일).
 * - 1년 이상 & 출근율 80% 미만: 1개월 개근 시 1일 기준으로 계산.
 */
export const calculateBasicLeave = (
  input: BasicLeaveInput,
): BasicLeaveResult => {
  const {
    joinDate,
    baseDate,
    employeeCount,
    weeklyWorkingHours,
    usedLeaveDays,
    attendanceRate,
    monthlyFullAttendance,
  } = input;

  if (!joinDate || !baseDate) {
    return ineligible({ usedLeaveDays }, "입사일과 기준일을 입력해야 합니다.");
  }

  const joined = toDate(joinDate);
  const base = toDate(baseDate);

  if (base < joined) {
    return ineligible(
      { usedLeaveDays },
      "기준일은 입사일보다 빠를 수 없습니다.",
    );
  }

  const serviceMonths = getServiceMonths(joined, base);
  const serviceYears = Math.floor(serviceMonths / 12);

  const eligibility = checkEligibility({ employeeCount, weeklyWorkingHours });
  if (!eligibility.eligible) {
    return ineligible(
      { serviceMonths, serviceYears, usedLeaveDays },
      eligibility.reason,
      eligibility.detailMessages,
    );
  }

  const detailMessages: string[] = [];
  let monthlyLeaveDays = 0;
  let annualLeaveDays = 0;

  if (serviceMonths < 12) {
    const targetMonthCount = Math.min(serviceMonths, 11);
    monthlyLeaveDays = monthlyFullAttendance
      .slice(0, targetMonthCount)
      .filter(Boolean).length;

    detailMessages.push(
      `계속근로기간이 ${serviceMonths}개월이므로 1년 미만 근로자 기준으로 계산했습니다.`,
    );
    detailMessages.push(
      `1개월 개근한 달 ${monthlyLeaveDays}개에 대해 월차 ${monthlyLeaveDays}일이 발생했습니다.`,
    );
  } else if (attendanceRate >= 80) {
    annualLeaveDays = annualLeaveForYears(serviceYears);

    detailMessages.push(
      `계속근로기간이 ${serviceYears}년이고 출근율이 ${attendanceRate}%이므로 1년 이상 연차 기준으로 계산했습니다.`,
    );
    detailMessages.push(
      `기본 연차 15일에 장기근속 가산 ${annualLeaveDays - 15}일을 반영했습니다.`,
    );
  } else {
    monthlyLeaveDays = monthlyFullAttendance.slice(0, 12).filter(Boolean).length;

    detailMessages.push(
      "출근율이 80% 미만이므로 1개월 개근 시 1일 기준으로 계산했습니다.",
    );
  }

  const totalGeneratedDays = monthlyLeaveDays + annualLeaveDays;
  const remainingLeaveDays = Math.max(totalGeneratedDays - usedLeaveDays, 0);

  return {
    isEligible: true,
    serviceMonths,
    serviceYears,
    monthlyLeaveDays,
    annualLeaveDays,
    totalGeneratedDays,
    usedLeaveDays,
    remainingLeaveDays,
    reason: "계산 완료",
    detailMessages,
  };
};
