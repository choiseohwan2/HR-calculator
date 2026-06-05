import { useState } from "react";
import {
  calculateSettlement,
  SettlementInput,
} from "../domain/leave";
import Field from "../components/Field";
import ResultItem from "../components/ResultItem";
import ResultBox from "../components/ResultBox";

function Part3SettlementPage() {
  const [form, setForm] = useState<SettlementInput>({
    joinDate: "",
    leaveDate: new Date().toISOString().slice(0, 10),
    grantBasis: "join",
    employeeCount: 5,
    weeklyWorkingHours: 40,
    attendanceRate: 100,
    usedLeaveDays: 0,
  });

  const result = calculateSettlement(form);

  const update = <K extends keyof SettlementInput>(
    key: K,
    value: SettlementInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="page">
      <header className="pageHeader">
        <h2>퇴사자 연차정산</h2>
        <p>입사일 기준 누적 발생연차에서 사용분을 차감해 미사용 잔여를 정산합니다.</p>
      </header>

      <div className="formGrid">
        <Field
          label="입사일"
          type="date"
          value={form.joinDate}
          onChange={(v) => update("joinDate", v)}
        />
        <Field
          label="퇴사일"
          type="date"
          value={form.leaveDate}
          onChange={(v) => update("leaveDate", v)}
        />
        <label className="field">
          <span>부여 기준</span>
          <select
            value={form.grantBasis}
            onChange={(e) =>
              update("grantBasis", e.target.value as SettlementInput["grantBasis"])
            }
          >
            <option value="join">입사일 기준</option>
            <option value="fiscal">회계연도 기준</option>
          </select>
        </label>
        <Field
          label="상시근로자 수"
          type="number"
          min={0}
          value={form.employeeCount}
          onChange={(v) => update("employeeCount", Number(v))}
        />
        <Field
          label="주 소정근로시간"
          type="number"
          min={0}
          value={form.weeklyWorkingHours}
          onChange={(v) => update("weeklyWorkingHours", Number(v))}
        />
        <Field
          label="출근율(%)"
          type="number"
          min={0}
          max={100}
          value={form.attendanceRate}
          onChange={(v) => update("attendanceRate", Number(v))}
        />
        <Field
          label="사용한 연차 일수"
          type="number"
          min={0}
          step={0.5}
          value={form.usedLeaveDays}
          onChange={(v) => update("usedLeaveDays", Number(v))}
        />
      </div>

      <section className="resultBox">
        <h3>정산 결과</h3>
        <div className="resultGrid">
          <ResultItem label="계속근로개월" value={`${result.serviceMonths}개월`} />
          <ResultItem label="계속근로연수" value={`${result.serviceYears}년`} />
          <ResultItem label="발생 월차" value={`${result.monthlyLeaveDays}일`} />
          <ResultItem label="발생 연차" value={`${result.annualLeaveDays}일`} />
          <ResultItem label="총 발생 휴가" value={`${result.totalGeneratedDays}일`} />
          <ResultItem label="사용 휴가" value={`${result.usedLeaveDays}일`} />
          <ResultItem label="미사용 잔여" value={`${result.remainingLeaveDays}일`} />
        </div>
        <ResultBox reason={result.reason} detailMessages={result.detailMessages} />
      </section>
    </section>
  );
}

export default Part3SettlementPage;
