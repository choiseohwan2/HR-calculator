type ResultItemProps = {
  label: string;
  value: string;
};

/** 결과 그리드의 단일 항목(라벨 + 값). */
function ResultItem({ label, value }: ResultItemProps) {
  return (
    <div className="resultItem">
      <p>{label}</p>
      <strong>{value}</strong>
    </div>
  );
}

export default ResultItem;
