import { useState } from "react";
import {
  calculatePartTimeLeave,
  PartTimeInput,
} from "../domain/leave";
import Field from "../components/Field";
import ResultItem from "../components/ResultItem";
import ResultBox from "../components/ResultBox";

function Part4PartTimePage() {
  const [form, setForm] = useState<PartTimeInput>({
    ordinaryWeeklyHours: 40,
    partTimeWeeklyHours: 20,
    ordinaryAnnualLeaveDays: 15,
    dailyWorkingHours: 8,
  });

  const result = calculatePartTimeLeave(form);

  const update = <K extends keyof PartTimeInput>(
    key: K,
    value: PartTimeInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="page">
      <header className="pageHeader">
        <h2>단시간근로자 비례연차</h2>
        <p>통상근로자 대비 소정근로시간 비례로 연차를 시간 단위로 계산합니다.</p>
      </header>

      <div className="formGrid">
        <Field
          label="통상근로자 주 소정근로시간"
          type="number"
          min={1}
          value={form.ordinaryWeeklyHours}
          onChange={(v) => update("ordinaryWeeklyHours", Number(v))}
        />
        <Field
          label="단시간근로자 주 소정근로시간"
          type="number"
          min={0}
          value={form.partTimeWeeklyHours}
          onChange={(v) => update("partTimeWeeklyHours", Number(v))}
        />
        <Field
          label="통상근로자 연차일수"
          type="number"
          min={1}
          value={form.ordinaryAnnualLeaveDays}
          onChange={(v) => update("ordinaryAnnualLeaveDays", Number(v))}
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
          <ResultItem label="비례율" value={`${result.ratio}`} />
          <ResultItem label="비례연차(시간)" value={`${result.proratedLeaveHours}시간`} />
          <ResultItem label="일 환산(참고)" value={`${result.proratedLeaveDays}일`} />
        </div>
        <ResultBox reason={result.reason} detailMessages={result.detailMessages} />
      </section>
    </section>
  );
}

export default Part4PartTimePage;
