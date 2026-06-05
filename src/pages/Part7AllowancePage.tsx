import { useState } from "react";
import {
  calculateAllowance,
  AllowanceInput,
} from "../domain/leave";
import Field from "../components/Field";
import ResultItem from "../components/ResultItem";
import ResultBox from "../components/ResultBox";

const won = (value: number) => `${value.toLocaleString()}원`;

function Part7AllowancePage() {
  const [form, setForm] = useState<AllowanceInput>({
    unusedLeaveDays: 5,
    monthlyOrdinaryWage: 3135000,
    monthlyWorkingHours: 209,
    dailyWorkingHours: 8,
  });

  const result = calculateAllowance(form);

  const update = <K extends keyof AllowanceInput>(
    key: K,
    value: AllowanceInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="page">
      <header className="pageHeader">
        <h2>미사용수당 계산</h2>
        <p>통상임금을 기준으로 연차 미사용수당을 계산합니다.</p>
      </header>

      <div className="formGrid">
        <Field
          label="미사용 연차 일수"
          type="number"
          min={0}
          step={0.5}
          value={form.unusedLeaveDays}
          onChange={(v) => update("unusedLeaveDays", Number(v))}
        />
        <Field
          label="월 통상임금(원)"
          type="number"
          min={0}
          value={form.monthlyOrdinaryWage}
          onChange={(v) => update("monthlyOrdinaryWage", Number(v))}
        />
        <Field
          label="월 소정근로시간"
          type="number"
          min={1}
          value={form.monthlyWorkingHours}
          onChange={(v) => update("monthlyWorkingHours", Number(v))}
          hint="주 40시간 기준 보통 209시간"
        />
        <Field
          label="1일 소정근로시간"
          type="number"
          min={1}
          value={form.dailyWorkingHours}
          onChange={(v) => update("dailyWorkingHours", Number(v))}
        />
      </div>

      <section className="resultBox">
        <h3>계산 결과</h3>
        <div className="resultGrid">
          <ResultItem label="시간급 통상임금" value={won(result.hourlyOrdinaryWage)} />
          <ResultItem label="1일 통상임금" value={won(result.dailyOrdinaryWage)} />
          <ResultItem label="미사용수당 총액" value={won(result.totalAllowance)} />
        </div>
        <ResultBox reason={result.reason} detailMessages={result.detailMessages} />
      </section>
    </section>
  );
}

export default Part7AllowancePage;
