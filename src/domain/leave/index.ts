export * from "./part1-basic";
export * from "./part2-fiscalYear";
export * from "./part3-settlement";
export * from "./part4-partTime";
export * from "./part5-deemedAttendance";
export * from "./part6-firstYearMonthly";
export * from "./part7-allowance";

export type PartId =
  | "part1"
  | "part2"
  | "part3"
  | "part4"
  | "part5"
  | "part6"
  | "part7";

export type PartMeta = {
  id: PartId;
  /** 사이드바 표시 순번 라벨. */
  order: string;
  title: string;
  description: string;
};

/** 사이드바/라우팅이 참조하는 파트 메타 목록. */
export const PARTS: PartMeta[] = [
  {
    id: "part1",
    order: "Part 1",
    title: "기본 연차 계산",
    description: "입사일 기준 연차·월차(근로기준법 제60조)",
  },
  {
    id: "part2",
    order: "Part 2",
    title: "회계연도 기준 연차",
    description: "회계연도 단위 비례부여 및 연도별 발생 내역",
  },
  {
    id: "part3",
    order: "Part 3",
    title: "퇴사자 연차정산",
    description: "입사일 기준 누적 발생연차 정산",
  },
  {
    id: "part4",
    order: "Part 4",
    title: "단시간근로자 비례연차",
    description: "소정근로시간 비례 연차(시간 단위)",
  },
  {
    id: "part5",
    order: "Part 5",
    title: "출근 간주 기간 반영",
    description: "육아휴직·산재·출산휴가 출근 간주 출근율",
  },
  {
    id: "part6",
    order: "Part 6",
    title: "입사 1년 월차 처리",
    description: "1년 시점 월차 사용분과 연차 15일 처리",
  },
  {
    id: "part7",
    order: "Part 7",
    title: "미사용수당 계산",
    description: "통상임금 기준 연차 미사용수당",
  },
];
