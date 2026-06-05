import { PartTimeInput, PartTimeResult } from "./types";

const round1 = (value: number): number => Math.round(value * 10) / 10;

const empty = (reason: string): PartTimeResult => ({
  isEligible: false,
  proratedLeaveHours: 0,
  proratedLeaveDays: 0,
  ratio: 0,
  reason,
  detailMessages: [],
});

/**
 * Part 4. 단시간근로자 비례연차(근로기준법 시행령 별표2).
 *
 * 연차시간 = 통상근로자 연차일수 × (단시간 소정근로시간 / 통상 소정근로시간) × 통상 1일 소정근로시간
 * 결과는 시간 단위로 부여하며, 일 환산은 참고용이다.
 *
 * 가정: 단시간근로자도 주 15시간 이상이어야 연차 발생(15시간 미만은 적용 제외).
 */
export const calculatePartTimeLeave = (
  input: PartTimeInput,
): PartTimeResult => {
  const {
    ordinaryWeeklyHours,
    partTimeWeeklyHours,
    ordinaryAnnualLeaveDays,
    dailyWorkingHours,
  } = input;

  if (ordinaryWeeklyHours <= 0 || dailyWorkingHours <= 0) {
    return empty("통상근로자 소정근로시간과 1일 소정근로시간을 입력해야 합니다.");
  }

  if (partTimeWeeklyHours < 15) {
    return empty(
      "단시간근로자의 주 소정근로시간이 15시간 미만이면 연차 적용 대상에서 제외됩니다.",
    );
  }

  const ratio = partTimeWeeklyHours / ordinaryWeeklyHours;
  const proratedLeaveHours = round1(
    ordinaryAnnualLeaveDays * ratio * dailyWorkingHours,
  );
  const proratedLeaveDays = round1(proratedLeaveHours / dailyWorkingHours);

  return {
    isEligible: true,
    proratedLeaveHours,
    proratedLeaveDays,
    ratio: round1(ratio * 100) / 100,
    reason: "계산 완료",
    detailMessages: [
      `비례율 = ${partTimeWeeklyHours} / ${ordinaryWeeklyHours} = ${round1(ratio * 100) / 100}.`,
      `연차시간 = ${ordinaryAnnualLeaveDays}일 × ${round1(ratio * 100) / 100} × ${dailyWorkingHours}시간 = ${proratedLeaveHours}시간.`,
      `1일 소정근로시간 ${dailyWorkingHours}시간 기준 약 ${proratedLeaveDays}일에 해당합니다.`,
    ],
  };
};
