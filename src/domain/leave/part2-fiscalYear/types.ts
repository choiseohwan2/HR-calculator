import { BaseResult } from "../shared/types";

export type FiscalYearInput = {
  joinDate: string;
  /** 회계연도 시작 월(1~12). 보통 1. */
  fiscalStartMonth: number;
  /** 회계연도 시작 일(1~31). 보통 1. */
  fiscalStartDay: number;
  /** 계산 기준일. */
  baseDate: string;
  employeeCount: number;
  weeklyWorkingHours: number;
  /** 출근율(%). 80% 이상 가정. */
  attendanceRate: number;
  usedLeaveDays: number;
};

/** 부여 시점별 내역. */
export type FiscalGrant = {
  /** 부여 시점 라벨(예: "2025-01-01"). */
  grantDate: string;
  /** 부여 일수. */
  days: number;
  /** 산정 근거(한국어). */
  basis: string;
};

export type FiscalYearResult = BaseResult & {
  grants: FiscalGrant[];
  totalGeneratedDays: number;
  usedLeaveDays: number;
  remainingLeaveDays: number;
};
