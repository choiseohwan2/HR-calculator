# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 프로젝트 개요

## Coding Principles

1. **Think First** — 가정하지 말 것. 불확실하면 묻기. 여러 해석 가능하면 명시.
2. **Simplicity** — 요청된 것만. 추측성 기능·추상화·유연성 추가 금지.
3. **Surgical** — 요청과 직접 관련된 코드만 수정. 인접 코드 개선 금지.
4. **Goal-Driven** — 검증 기준 명시 후 실행. 멀티스텝은 계획 먼저.
5. **Language** — 모든 답변은 한국어로. 

근로기준법상 연차·월차 유급휴가를 계산하는 Windows 데스크톱 계산기입니다
(Tauri 2 + React 19 + TypeScript). DB나 영속성이 없는 무상태(stateless) 계산기로,
모든 결과는 현재 폼 입력값만으로 도출됩니다. Rust/Tauri 레이어는 사실상 기본
템플릿 그대로이며(`greet` 커맨드만 존재), 실제 로직은 모두 프런트엔드에 있습니다.

## 명령어

패키지 매니저는 **pnpm**입니다(`pnpm@10.33.0`). 설치는 `pnpm install`.

- `pnpm dev` — Vite 개발 서버만 실행(브라우저, 포트 1420, `strictPort`)
- `pnpm tauri dev` — 데스크톱 앱 전체 실행(`beforeDevCommand`로 Vite를 띄운 뒤 Rust 셸 실행)
- `pnpm build` — `tsc` 타입체크 + `vite build`로 `dist/` 생성
- `pnpm tauri build` — Windows 배포본 빌드
- `pnpm preview` — 빌드된 프런트엔드 미리보기

테스트 러너, 린터, 포매터는 설정되어 있지 않습니다. 유일한 자동 검사는 타입체크이며,
`pnpm build`(또는 `tsc --noEmit`)로 타입을 검증합니다. 테스트를 추가한다면 스크립트도
함께 추가하고 이 문서에 기록하세요.

## 아키텍처

계산기는 **7개 파트**로 구성되며, 각 파트는 도메인(순수 함수)과 페이지(UI)로 분리됩니다.

### 도메인 — `src/domain/leave/`

파트별 폴더 구조입니다. 각 calculator는 React/Tauri를 import하지 않는 순수 함수이며,
`reason`/`detailMessages`(한국어)를 포함한 결과 객체를 반환합니다. 이 패턴을 유지하세요.

- `shared/` — 공통 모듈. `date.ts`(`toDate`, `getServiceMonths`, `diffDays`),
  `eligibility.ts`(`checkEligibility`로 5인 미만·주15h 미만 가드, `annualLeaveForYears`로
  `15 + floor((연수-1)/2)` 최대 25 산정), `types.ts`(`BaseResult` 등).
- `part1-basic/` ~ `part7-allowance/` — 각 폴더에 `types.ts`/`calculator.ts`/`index.ts`.
- `index.ts` — 전체 re-export + 사이드바가 참조하는 `PARTS` 메타 배열(`PartId`, 라벨/설명).

파트별 핵심 로직(표준 규정, 세부 가정은 각 `calculator.ts` 주석 참고):

1. **part1 기본 연차** — 1년 미만=개근월수(최대11), 1년 이상&출근율≥80%=`annualLeaveForYears`,
   출근율<80%=개근월 카운팅. `shared`의 가드/산정 함수를 재사용.
2. **part2 회계연도** — 1년 미만 월차 + 다음 회계연도 비례연차(`15 × 재직일수/365`) +
   이후 회계연도마다 가산. 부여 내역을 `grants[]`로 반환.
3. **part3 퇴사자 정산** — 입사일 기준 누적(월차 11 + 매년 `annualLeaveForYears`) − 사용분.
4. **part4 단시간 비례연차** — `통상연차 × (단시간시간/통상시간) × 1일시간`, **시간 단위** 반환.
5. **part5 출근 간주** — 출산휴가·육아휴직·산재요양을 출근 간주해 `출근율 = (출근+간주)/소정근로일`.
6. **part6 입사 1년 월차** — 현행 해석(월차와 1년 연차 15일 별개, 공제 안 함), 365일 초과 시 15일 발생.
7. **part7 미사용수당** — `시간급=월통상임금/월소정시간`, `1일통상임금=시간급×1일시간`, `×미사용일수`.

### UI — `src/App.tsx`, `src/components/`, `src/pages/`

- `App.tsx`는 `activePart` `useState`로 페이지를 전환하는 **상태 기반 라우터**입니다
  (react-router 미사용). `Sidebar`가 `PARTS` 메타로 네비게이션을 렌더합니다.
- 각 `pages/PartN*.tsx`는 제어 컴포넌트로, 입력을 하나의 `useState`에 보관하고
  **매 렌더링마다** 해당 calculator를 호출합니다(버튼·effect 없음 — 입력 즉시 갱신).
- 공통 UI는 `components/`의 `Field`/`ResultItem`/`ResultBox`/`Sidebar`로 재사용합니다.
- `main.tsx`는 `React.StrictMode` 아래에서 앱을 마운트합니다.

법적 로직을 수정할 때는 해당 분기를 설명하는 `detailMessages` 문구도 함께 동기화하세요.
새 파트를 추가하려면: `domain/leave/partN-*/` 생성 → `domain/leave/index.ts`에 export +
`PARTS` 항목 추가 → `pages/`에 페이지 작성 → `App.tsx`의 `PAGES` 맵에 등록.

## Tauri 참고사항

- Rust 셸은 `src-tauri/`에 있습니다(`src/lib.rs`에 `run()` 진입점과 커맨드, `main.rs`는 이를 호출만 함). 프런트엔드↔Rust IPC는 현재 계산기에서 사용하지 않습니다.
- `tauri.conf.json`이 dev/build 명령어를 연결하고 `frontendDist`를 `../dist`로 지정합니다.
- `src-tauri/target/`은 용량이 큰 빌드 산출물입니다 — 검색 시 제외하세요.
