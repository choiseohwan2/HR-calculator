type FieldProps = {
  label: string;
  type?: "number" | "date" | "text";
  value: string | number;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
};

/** 라벨 + 단일 입력 필드. 기존 .field 스타일을 컴포넌트화한 것. */
function Field({
  label,
  type = "text",
  value,
  onChange,
  min,
  max,
  step,
  hint,
}: FieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type={type}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.target.value)}
      />
      {hint && <small className="fieldHint">{hint}</small>}
    </label>
  );
}

export default Field;
