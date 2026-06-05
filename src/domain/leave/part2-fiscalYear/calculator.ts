import { toDate, getServiceMonths, diffDays } from "../shared/date";
import { checkEligibility, annualLeaveForYears } from "../shared/eligibility";
import { FiscalYearInput, FiscalYearResult, FiscalGrant } from "./types";

const addYears = (date: Date, years: number): Date => {
  const next = new Date(date);
  next.setFullYear(date.getFullYear() + years);
  return next;
};

const ymd = (date: Date): string => date.toISOString().slice(0, 10);

/** 소수점 첫째 자리 반올림. */
const round1 = (value: number): number => Math.round(value * 10) / 10;

const empty = (reason: string, detailMessages: string[] = []): FiscalYearResult => ({
  isEligible: false,
  grants: [],
  totalGeneratedDays: 0,
  usedLeaveDays: 0,
  remainingLeaveDays: 0,
  reason,
  detailMessages,
});

/**
 * Part 2. 회계연도 기준 연차 계산.
 *
 * 표준 모델(가정):
 * - 입사 1년 미만 구간: 매월 개근 시 월차 1일(개근 가정, 최대 11일).
 * - 입사 다음 회계연도 시작일: 첫해 비례연차 = 15 × (입사일~회계연도말 재직일수 / 365),
 *   소수점 첫째 자리 반올림.
 * - 이후 매 회계연도 시작일: 15일 + 장기근속 가산(근속연수 기준, 최대 25일).
 * - 출근율 80% 미만은 표준 범위를 벗어나므로 경고만 남기고 80% 이상으로 계산한다.
 */
export const calculateFiscalYearLeave = (
  input: FiscalYearInput,
): FiscalYearResult => {
  const {
    joinDate,
    fiscalStartMonth,
    fiscalStartDay,
    baseDate,
    employeeCount,
    weeklyWorkingHours,
    attendanceRate,
    usedLeaveDays,
  } = input;

  if (!joinDate || !baseDate) {
    return empty("입사일과 기준일을 입력해야 합니다.");
  }

  const join = toDate(joinDate);
  const base = toDate(baseDate);

  if (base < join) {
    return empty("기준일은 입사일보다 빠를 수 없습니다.");
  }

  const eligibility = checkEligibility({ employeeCount, weeklyWorkingHours });
  if (!eligibility.eligible) {
    return empty(eligibility.reason, eligibility.detailMessages);
  }

  const detailMessages: string[] = [];
  const grants: FiscalGrant[] = [];

  if (attendanceRate < 80) {
    detailMessages.push(
      "출근율이 80% 미만입니다. 표준 비례·연차 부여 가정(80% 이상)으로 계산하므로 실제와 다를 수 있습니다.",
    );
  }

  // 1) 입사 1년 미만 월차(개근 가정)
  const firstAnniversary = addYears(join, 1);
  const monthlyEnd = base < firstAnniversary ? base : firstAnniversary;
  const monthlyMonths = Math.min(getServiceMonths(join, monthlyEnd), 11);
  if (monthlyMonths > 0) {
    grants.push({
      grantDate: ymd(join),
      days: monthlyMonths,
      basis: `입사 1년 미만 구간 월차 ${monthlyMonths}일(매월 개근 가정).`,
    });
  }

  // 2) 입사 다음 회계연도 시작일에 부여되는 첫해 비례연차
  let nextFiscal = new Date(join.getFullYear(), fiscalStartMonth - 1, fiscalStartDay);
  nextFiscal.setHours(0, 0, 0, 0);
  if (nextFiscal <= join) {
    nextFiscal = addYears(nextFiscal, 1);
  }

  if (nextFiscal <= base) {
    const workedDays = diffDays(join, nextFiscal); // 입사일~회계연도말 재직일수
    const prorated = round1((15 * workedDays) / 365);
    grants.push({
      grantDate: ymd(nextFiscal),
      days: prorated,
      basis: `첫 회계연도 비례연차 15 × (${workedDays}일 / 365) = ${prorated}일.`,
    });

    // 3) 이후 매 회계연도 시작일: 15일 + 장기근속 가산
    let cursor = addYears(nextFiscal, 1);
    while (cursor <= base) {
      const yearsAtGrant = Math.floor(getServiceMonths(join, cursor) / 12);
      const days = annualLeaveForYears(yearsAtGrant);
      grants.push({
        grantDate: ymd(cursor),
        days,
        basis: `근속 ${yearsAtGrant}년차 회계연도 연차 ${days}일(기본 15일 + 가산 ${days - 15}일).`,
      });
      cursor = addYears(cursor, 1);
    }
  } else {
    detailMessages.push(
      "아직 다음 회계연도 시작일이 도래하지 않아 비례연차는 발생하지 않았습니다.",
    );
  }

  const totalGeneratedDays = round1(
    grants.reduce((sum, grant) => sum + grant.days, 0),
  );
  const remainingLeaveDays = Math.max(round1(totalGeneratedDays - usedLeaveDays), 0);

  return {
    isEligible: true,
    grants,
    totalGeneratedDays,
    usedLeaveDays,
    remainingLeaveDays,
    reason: grants.length > 0 ? "계산 완료" : "발생한 연차가 없습니다.",
    detailMessages,
  };
};
