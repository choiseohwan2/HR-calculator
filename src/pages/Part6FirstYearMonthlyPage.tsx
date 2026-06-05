import { useState } from "react";
import {
  calculateFirstYearMonthly,
  FirstYearMonthlyInput,
} from "../domain/leave";
import Field from "../components/Field";
import ResultItem from "../components/ResultItem";
import ResultBox from "../components/ResultBox";

function Part6FirstYearMonthlyPage() {
  const [form, setForm] = useState<FirstYearMonthlyInput>({
    monthlyGeneratedDays: 11,
    monthlyUsedDays: 0,
    attendanceMet: true,
    workedBeyondOneYear: true,
  });

  const result = calculateFirstYearMonthly(form);

  const update = <K extends keyof FirstYearMonthlyInput>(
    key: K,
    value: FirstYearMonthlyInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="page">
      <header className="pageHeader">
        <h2>입사 1년 월차 처리</h2>
        <p>
          1년 미만 월차와 1년 시점 연차 15일을 현행 해석(별개 발생)으로 처리합니다.
        </p>
      </header>

      <div className="formGrid">
        <Field
          label="1년 미만 월차 발생(최대 11)"
          type="number"
          min={0}
          max={11}
          value={form.monthlyGeneratedDays}
          onChange={(v) => update("monthlyGeneratedDays", Number(v))}
        />
        <Field
          label="월차 사용일수"
          type="number"
          min={0}
          step={0.5}
          value={form.monthlyUsedDays}
          onChange={(v) => update("monthlyUsedDays", Number(v))}
        />
        <label className="checkItem">
          <input
            type="checkbox"
            checked={form.attendanceMet}
            onChange={(e) => update("attendanceMet", e.target.checked)}
          />
          <span>1년차 출근율 80% 이상</span>
        </label>
        <label className="checkItem">
          <input
            type="checkbox"
            checked={form.workedBeyondOneYear}
            onChange={(e) => update("workedBeyondOneYear", e.target.checked)}
          />
          <span>1년(365일) 초과 근무</span>
        </label>
      </div>

      <section className="resultBox">
        <h3>계산 결과</h3>
        <div className="resultGrid">
          <ResultItem label="월차 발생" value={`${result.monthlyGeneratedDays}일`} />
          <ResultItem label="월차 사용" value={`${result.monthlyUsedDays}일`} />
          <ResultItem label="월차 잔여" value={`${result.monthlyRemainingDays}일`} />
          <ResultItem label="1년 시점 연차" value={`${result.annualLeaveDays}일`} />
          <ResultItem label="총 보유(현행)" value={`${result.totalAvailableDays}일`} />
          <ResultItem label="구 해석(참고)" value={`${result.legacyDeductedDays}일`} />
        </div>
        <ResultBox reason={result.reason} detailMessages={result.detailMessages} />
      </section>
    </section>
  );
}

export default Part6FirstYearMonthlyPage;
