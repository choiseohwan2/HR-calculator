import { DeemedAttendanceInput, DeemedAttendanceResult } from "./types";

const round1 = (value: number): number => Math.round(value * 10) / 10;

const empty = (reason: string): DeemedAttendanceResult => ({
  isEligible: false,
  deemedDays: 0,
  attendanceRate: 0,
  meetsEightyPercent: false,
  reason,
  detailMessages: [],
});

/**
 * Part 5. 출근 간주 기간을 반영한 출근율 계산.
 *
 * 출산전후휴가·육아휴직·업무상 재해(산재) 요양기간은 출근한 것으로 간주한다.
 * 출근율 = (실제 출근일 + 출근 간주일) / 연간 소정근로일 × 100.
 *
 * 가정: 연간 소정근로일(분모)은 그대로 두고 간주일을 분자에 포함하는 방식으로 계산한다.
 * 산출된 출근율은 Part 1·2의 80% 판정에 활용할 수 있다.
 */
export const calculateDeemedAttendance = (
  input: DeemedAttendanceInput,
): DeemedAttendanceResult => {
  const {
    annualWorkingDays,
    actualAttendanceDays,
    maternityLeaveDays,
    parentalLeaveDays,
    industrialAccidentDays,
    absentDays,
  } = input;

  if (annualWorkingDays <= 0) {
    return empty("연간 소정근로일수를 입력해야 합니다.");
  }

  const deemedDays =
    maternityLeaveDays + parentalLeaveDays + industrialAccidentDays;
  const numerator = actualAttendanceDays + deemedDays;
  const attendanceRate = round1(
    Math.min((numerator / annualWorkingDays) * 100, 100),
  );
  const meetsEightyPercent = attendanceRate >= 80;

  const detailMessages: string[] = [
    `출근 간주 = 출산전후휴가 ${maternityLeaveDays}일 + 육아휴직 ${parentalLeaveDays}일 + 산재요양 ${industrialAccidentDays}일 = ${deemedDays}일.`,
    `출근율 = (출근 ${actualAttendanceDays}일 + 간주 ${deemedDays}일) / 소정근로일 ${annualWorkingDays}일 = ${attendanceRate}%.`,
    meetsEightyPercent
      ? "출근율 80% 이상이므로 해당 연도 연차(15일+)가 정상 발생합니다."
      : "출근율 80% 미만이므로 1개월 개근 시 1일 기준으로 전환될 수 있습니다.",
  ];

  if (numerator + absentDays > annualWorkingDays) {
    detailMessages.push(
      "출근일+간주일+결근일 합계가 소정근로일을 초과합니다. 입력값을 확인하세요.",
    );
  }

  return {
    isEligible: true,
    deemedDays,
    attendanceRate,
    meetsEightyPercent,
    reason: "계산 완료",
    detailMessages,
  };
};
