import { FirstYearMonthlyInput, FirstYearMonthlyResult } from "./types";

/**
 * Part 6. 입사 1년 시점의 월차 사용분 처리.
 *
 * 현행 해석(2021년 대법원 판례·고용노동부 행정해석 변경 반영):
 * - 1년 미만 구간 월차(최대 11일)와 1년 시점 연차 15일은 "별개"로 발생한다.
 * - 1년 미만에 사용한 월차를 1년 시점 연차 15일에서 공제하지 않는다.
 * - 1년 시점 연차 15일은 "1년간 근로를 마친 다음 날" 발생하므로,
 *   정확히 365일만 근무하고 퇴직하면 15일은 발생하지 않는다(366일째 발생).
 *
 * 참고용으로 구 행정해석(월차를 연차에서 공제)에 따른 보유 일수도 함께 제시한다.
 */
export const calculateFirstYearMonthly = (
  input: FirstYearMonthlyInput,
): FirstYearMonthlyResult => {
  const {
    monthlyGeneratedDays,
    monthlyUsedDays,
    attendanceMet,
    workedBeyondOneYear,
  } = input;

  const generated = Math.min(Math.max(monthlyGeneratedDays, 0), 11);
  const used = Math.max(monthlyUsedDays, 0);
  const monthlyRemainingDays = Math.max(generated - used, 0);

  const detailMessages: string[] = [];

  let annualLeaveDays = 0;
  if (!workedBeyondOneYear) {
    detailMessages.push(
      "정확히 1년(365일)만 근무했으므로 1년 시점 연차 15일은 발생하지 않습니다(다음 날 발생).",
    );
  } else if (!attendanceMet) {
    detailMessages.push(
      "1년차 출근율이 80% 미만이므로 1년 시점 연차 15일이 발생하지 않습니다.",
    );
  } else {
    annualLeaveDays = 15;
    detailMessages.push(
      "1년 초과 근무 + 출근율 80% 이상이므로 1년 시점 연차 15일이 발생합니다.",
    );
  }

  // 현행: 월차 잔여 + 연차 15일(별개)
  const totalAvailableDays = monthlyRemainingDays + annualLeaveDays;

  // 구 해석: 1년 시점 보유 = 11일 - 월차사용분 + (15 - 월차사용분) 형태로 공제하던 방식.
  // 여기서는 "연차 15일에서 월차 사용분을 공제"한 보유 일수로 비교 제시한다.
  const legacyDeductedDays = Math.max(
    monthlyRemainingDays + Math.max(annualLeaveDays - used, 0),
    0,
  );

  detailMessages.push(
    `월차 발생 ${generated}일 중 ${used}일 사용 → 월차 잔여 ${monthlyRemainingDays}일.`,
  );
  detailMessages.push(
    `현행 기준 1년 시점 총 보유 = 월차 잔여 ${monthlyRemainingDays}일 + 연차 ${annualLeaveDays}일 = ${totalAvailableDays}일.`,
  );
  if (legacyDeductedDays !== totalAvailableDays) {
    detailMessages.push(
      `참고) 구 해석(연차에서 월차 사용분 공제) 적용 시 ${legacyDeductedDays}일로, 현행보다 ${totalAvailableDays - legacyDeductedDays}일 적습니다.`,
    );
  }

  return {
    isEligible: true,
    monthlyGeneratedDays: generated,
    monthlyUsedDays: used,
    monthlyRemainingDays,
    annualLeaveDays,
    totalAvailableDays,
    legacyDeductedDays,
    reason: "계산 완료",
    detailMessages,
  };
};
