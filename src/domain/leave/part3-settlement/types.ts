import { BaseResult } from "../shared/types";

export type SettlementInput = {
  joinDate: string;
  /** 퇴사일(마지막 근무일 다음 날 또는 퇴직일). */
  leaveDate: string;
  /** 부여 기준. 정산은 입사일 기준이 원칙이며, 회계연도 선택 시 안내 문구를 추가한다. */
  grantBasis: "join" | "fiscal";
  employeeCount: number;
  weeklyWorkingHours: number;
  attendanceRate: number;
  usedLeaveDays: number;
};

export type SettlementResult = BaseResult & {
  serviceMonths: number;
  serviceYears: number;
  monthlyLeaveDays: number;
  annualLeaveDays: number;
  totalGeneratedDays: number;
  usedLeaveDays: number;
  /** 미사용 잔여(수당 대상). */
  remainingLeaveDays: number;
};
