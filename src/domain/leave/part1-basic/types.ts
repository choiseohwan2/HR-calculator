import { BaseResult } from "../shared/types";

export type BasicLeaveInput = {
  joinDate: string;
  baseDate: string;
  employeeCount: number;
  weeklyWorkingHours: number;
  usedLeaveDays: number;
  attendanceRate: number;
  /** 1년 미만 구간 월별 개근 여부(최대 11개월). */
  monthlyFullAttendance: boolean[];
};

export type BasicLeaveResult = BaseResult & {
  serviceMonths: number;
  serviceYears: number;
  monthlyLeaveDays: number;
  annualLeaveDays: number;
  totalGeneratedDays: number;
  usedLeaveDays: number;
  remainingLeaveDays: number;
};
