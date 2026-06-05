// 파트 공통 타입.

/** 연차 계산 대상 사업장/근로자 자격 입력. */
export type EligibilityInput = {
  /** 상시근로자 수. 5인 미만이면 제외. */
  employeeCount: number;
  /** 주 소정근로시간. 15시간 미만이면 제외. */
  weeklyWorkingHours: number;
};

/** 자격 판정 결과. eligible=false면 reason/detailMessages로 사유를 전달한다. */
export type EligibilityResult = {
  eligible: boolean;
  reason: string;
  detailMessages: string[];
};

/** 모든 파트 결과가 공유하는 기본 필드. */
export type BaseResult = {
  /** 계산 수행 가능 여부(자격/입력 충족). */
  isEligible: boolean;
  /** 한 줄 판정 문구. */
  reason: string;
  /** 계산 근거 설명(한국어). */
  detailMessages: string[];
};
