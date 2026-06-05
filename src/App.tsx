import { useState, type JSX } from "react";
import "./App.css";
import { PARTS, PartId } from "./domain/leave";
import Sidebar from "./components/Sidebar";
import Part1BasicPage from "./pages/Part1BasicPage";
import Part2FiscalYearPage from "./pages/Part2FiscalYearPage";
import Part3SettlementPage from "./pages/Part3SettlementPage";
import Part4PartTimePage from "./pages/Part4PartTimePage";
import Part5DeemedAttendancePage from "./pages/Part5DeemedAttendancePage";
import Part6FirstYearMonthlyPage from "./pages/Part6FirstYearMonthlyPage";
import Part7AllowancePage from "./pages/Part7AllowancePage";

const PAGES: Record<PartId, () => JSX.Element> = {
  part1: Part1BasicPage,
  part2: Part2FiscalYearPage,
  part3: Part3SettlementPage,
  part4: Part4PartTimePage,
  part5: Part5DeemedAttendancePage,
  part6: Part6FirstYearMonthlyPage,
  part7: Part7AllowancePage,
};

function App() {
  const [activePart, setActivePart] = useState<PartId>("part1");

  const ActivePage = PAGES[activePart];

  return (
    <main className="app">
      <Sidebar parts={PARTS} activeId={activePart} onSelect={setActivePart} />

      <div className="content">
        <ActivePage />

        <footer className="notice">
          본 계산기는 근로기준법 제60조·제62조 기준의 일반적인 연차유급휴가 계산을
          목적으로 합니다. 회사 취업규칙, 회계연도 기준 부여 방식, 휴직, 단시간근로자
          비례 계산 등에 따라 실제 결과는 달라질 수 있습니다.
        </footer>
      </div>
    </main>
  );
}

export default App;
