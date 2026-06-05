import { useState } from "react";
import {
  calculateFiscalYearLeave,
  FiscalYearInput,
} from "../domain/leave";
import Field from "../components/Field";
import ResultItem from "../components/ResultItem";
import ResultBox from "../components/ResultBox";

function Part2FiscalYearPage() {
  const [form, setForm] = useState<FiscalYearInput>({
    joinDate: "",
    fiscalStartMonth: 1,
    fiscalStartDay: 1,
    baseDate: new Date().toISOString().slice(0, 10),
    employeeCount: 5,
    weeklyWorkingHours: 40,
    attendanceRate: 100,
    usedLeaveDays: 0,
  });

  const result = calculateFiscalYearLeave(form);

  const update = <K extends keyof FiscalYearInput>(
    key: K,
    value: FiscalYearInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="page">
      <header className="pageHeader">
        <h2>회계연도 기준 연차</h2>
        <p>회계연도 단위로 비례연차와 연도별 발생 내역을 계산합니다.</p>
      </header>

      <div className="formGrid">
        <Field
          label="입사일"
          type="date"
          value={form.joinDate}
          onChange={(v) => update("joinDate", v)}
        />
        <Field
          label="기준일"
          type="date"
          value={form.baseDate}
          onChange={(v) => update("baseDate", v)}
        />
        <Field
          label="회계연도 시작 월"
          type="number"
          min={1}
          max={12}
          value={form.fiscalStartMonth}
          onChange={(v) => update("fiscalStartMonth", Number(v))}
        />
        <Field
          label="회계연도 시작 일"
          type="number"
          min={1}
          max={31}
          value={form.fiscalStartDay}
          onChange={(v) => update("fiscalStartDay", Number(v))}
        />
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
        <h3>계산 결과</h3>
        <div className="resultGrid">
          <ResultItem label="총 발생 연차" value={`${result.totalGeneratedDays}일`} />
          <ResultItem label="사용 연차" value={`${result.usedLeaveDays}일`} />
          <ResultItem label="잔여 연차" value={`${result.remainingLeaveDays}일`} />
        </div>

        {result.grants.length > 0 && (
          <table className="grantTable">
            <thead>
              <tr>
                <th>부여 시점</th>
                <th>일수</th>
                <th>근거</th>
              </tr>
            </thead>
            <tbody>
              {result.grants.map((grant) => (
                <tr key={`${grant.grantDate}-${grant.basis}`}>
                  <td>{grant.grantDate}</td>
                  <td>{grant.days}일</td>
                  <td>{grant.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <ResultBox reason={result.reason} detailMessages={result.detailMessages} />
      </section>
    </section>
  );
}

export default Part2FiscalYearPage;
