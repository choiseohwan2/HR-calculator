import { useState } from "react";
import {
  calculateDeemedAttendance,
  DeemedAttendanceInput,
} from "../domain/leave";
import Field from "../components/Field";
import ResultItem from "../components/ResultItem";
import ResultBox from "../components/ResultBox";

function Part5DeemedAttendancePage() {
  const [form, setForm] = useState<DeemedAttendanceInput>({
    annualWorkingDays: 245,
    actualAttendanceDays: 150,
    maternityLeaveDays: 0,
    parentalLeaveDays: 95,
    industrialAccidentDays: 0,
    absentDays: 0,
  });

  const result = calculateDeemedAttendance(form);

  const update = <K extends keyof DeemedAttendanceInput>(
    key: K,
    value: DeemedAttendanceInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="page">
      <header className="pageHeader">
        <h2>출근 간주 기간 반영</h2>
        <p>출산전후휴가·육아휴직·산재요양 기간을 출근으로 간주해 출근율을 계산합니다.</p>
      </header>

      <div className="formGrid">
        <Field
          label="연간 소정근로일수"
          type="number"
          min={1}
          value={form.annualWorkingDays}
          onChange={(v) => update("annualWorkingDays", Number(v))}
        />
        <Field
          label="실제 출근일수"
          type="number"
          min={0}
          value={form.actualAttendanceDays}
          onChange={(v) => update("actualAttendanceDays", Number(v))}
        />
        <Field
          label="출산전후휴가 일수"
          type="number"
          min={0}
          value={form.maternityLeaveDays}
          onChange={(v) => update("maternityLeaveDays", Number(v))}
        />
        <Field
          label="육아휴직 일수"
          type="number"
          min={0}
          value={form.parentalLeaveDays}
          onChange={(v) => update("parentalLeaveDays", Number(v))}
        />
        <Field
          label="산재요양 일수"
          type="number"
          min={0}
          value={form.industrialAccidentDays}
          onChange={(v) => update("industrialAccidentDays", Number(v))}
        />
        <Field
          label="결근일수"
          type="number"
          min={0}
          value={form.absentDays}
          onChange={(v) => update("absentDays", Number(v))}
        />
      </div>

      <section className="resultBox">
        <h3>계산 결과</h3>
        <div className="resultGrid">
          <ResultItem label="출근 간주 합계" value={`${result.deemedDays}일`} />
          <ResultItem label="출근율" value={`${result.attendanceRate}%`} />
          <ResultItem
            label="80% 충족"
            value={result.meetsEightyPercent ? "충족" : "미충족"}
          />
        </div>
        <ResultBox reason={result.reason} detailMessages={result.detailMessages} />
      </section>
    </section>
  );
}

export default Part5DeemedAttendancePage;
