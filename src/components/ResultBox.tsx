type ResultBoxProps = {
  reason: string;
  detailMessages: string[];
};

/** 판정 문구 + 계산 근거 목록 공통 표시. */
function ResultBox({ reason, detailMessages }: ResultBoxProps) {
  return (
    <div className="reasonBox">
      <strong>판정</strong>
      <p>{reason}</p>

      {detailMessages.length > 0 && (
        <ul>
          {detailMessages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ResultBox;
