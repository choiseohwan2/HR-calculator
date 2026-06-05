import { useState } from "react";
import {
  calculateBasicLeave,
  BasicLeaveInput,
} from "../domain/leave";
import Field from "../components/Field";
import ResultItem from "../components/ResultItem";
import ResultBox from "../components/ResultBox";

function Part1BasicPage() {
  const [form, setForm] = useState<BasicLeaveInput>({
    joinDate: "",
    baseDate: new Date().toISOString().slice(0, 10),
    employeeCount: 5,
    weeklyWorkingHours: 40,
    usedLeaveDays: 0,
    attendanceRate: 100,
    monthlyFullAttendance: Array(11).fill(true),
  });

  const result = calculateBasicLeave(form);

  const update = <K extends keyof BasicLeaveInput>(
    key: K,
    value: BasicLeaveInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const updateMonth = (index: number, checked: boolean) => {
    setForm((prev) => {
      const copied = [...prev.monthlyFullAttendance];
      copied[index] = checked;
      return { ...prev, monthlyFullAttendance: copied };
    });
  };

  return (
    <section className="page">
      <header className="pageHeader">
        <h2>기본 연차 계산</h2>
        <p>입사일 기준으로 연차·월차를 계산합니다(근로기준법 제60조 일반 기준).</p>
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
          label="사용한 연차 일수"
          type="number"
          min={0}
          step={0.5}
          value={form.usedLeaveDays}
          onChange={(v) => update("usedLeaveDays", Number(v))}
        />
        <Field
          label="출근율(%)"
          type="number"
          min={0}
          max={100}
          value={form.attendanceRate}
          onChange={(v) => update("attendanceRate", Number(v))}
        />
      </div>

      <section className="attendanceSection">
        <h3>1년 미만 월별 개근 여부</h3>
        <p>입사 후 1개월 단위로 개근한 경우 체크합니다. 계산 대상 개월 수만 반영됩니다.</p>
        <div className="attendanceGrid">
          {form.monthlyFullAttendance.map((checked, index) => (
            <label key={index} className="checkItem">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => updateMonth(index, e.target.checked)}
              />
              <span>{index + 1}개월차 개근</span>
            </label>
          ))}
        </div>
      </section>

      <section className="resultBox">
        <h3>계산 결과</h3>
        <div className="resultGrid">
          <ResultItem label="계속근로개월" value={`${result.serviceMonths}개월`} />
          <ResultItem label="계속근로연수" value={`${result.serviceYears}년`} />
          <ResultItem label="발생 월차" value={`${result.monthlyLeaveDays}일`} />
          <ResultItem label="발생 연차" value={`${result.annualLeaveDays}일`} />
          <ResultItem label="총 발생 휴가" value={`${result.totalGeneratedDays}일`} />
          <ResultItem label="사용 휴가" value={`${result.usedLeaveDays}일`} />
          <ResultItem label="잔여 휴가" value={`${result.remainingLeaveDays}일`} />
        </div>
        <ResultBox reason={result.reason} detailMessages={result.detailMessages} />
      </section>
    </section>
  );
}

export default Part1BasicPage;
