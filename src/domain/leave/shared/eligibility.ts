import { EligibilityInput, EligibilityResult } from "./types";

/**
 * 연차유급휴가 계산 대상 자격 공통 가드.
 * - 상시근로자 5인 미만 사업장: 근로기준법 제60조 연차 적용 제외(일반 기준).
 * - 4주 평균 1주 소정근로시간 15시간 미만: 연차 적용 제외.
 *
 * 가정: 회사 취업규칙으로 5인 미만에도 연차를 부여하는 경우 등은 반영하지 않는다.
 */
export const checkEligibility = (
  input: EligibilityInput,
): EligibilityResult => {
  if (input.employeeCount < 5) {
    return {
      eligible: false,
      reason: "상시근로자 5인 미만 사업장은 연차유급휴가 계산 대상에서 제외했습니다.",
      detailMessages: [
        "근로기준법 제60조 연차유급휴가는 일반적으로 상시근로자 5인 이상 사업장 기준으로 계산합니다.",
      ],
    };
  }

  if (input.weeklyWorkingHours < 15) {
    return {
      eligible: false,
      reason: "주 소정근로시간 15시간 미만 근로자는 연차 계산 대상에서 제외했습니다.",
      detailMessages: [
        "4주 평균 1주 소정근로시간이 15시간 미만인 경우 일반적인 연차유급휴가 계산 대상에서 제외됩니다.",
      ],
    };
  }

  return { eligible: true, reason: "", detailMessages: [] };
};

/**
 * 1년 이상 근로자의 연차일수(출근율 80% 이상 가정).
 * 기본 15일 + 3년차부터 2년마다 1일 가산, 최대 25일.
 */
export const annualLeaveForYears = (serviceYears: number): number => {
  const additional = serviceYears >= 3 ? Math.floor((serviceYears - 1) / 2) : 0;
  return Math.min(15 + additional, 25);
};
