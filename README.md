# Worklife Memo

가볍고 빠른 메모 앱입니다. 제목·본문 작성, 태그/고정, 체크리스트, 통합 검색을 지원하며 데이터는 브라우저 로컬에 저장됩니다. React + TypeScript + Vite + Tailwind + shadcn/ui로 구현되었습니다.

주요 기능
- 빠른 작성: 키보드 친화적인 제목/본문 입력
- 태그와 고정(Pin)으로 간단한 분류/우선순위
- 체크리스트 항목 완료 상태 관리
- 제목·본문·태그·체크리스트 텍스트 통합 검색
- 로컬 우선 저장(localStorage), 백엔드 없이 동작

기술 스택
- React 18, TypeScript, Vite 5
- Tailwind CSS, shadcn/ui(Radix 기반)
- React Router, TanStack Query

시작하기
사전 준비
- Node.js 18+ (nvm 권장)
- Corepack 활성화: `corepack enable` (Yarn Berry 사용)

설치 및 실행
```sh
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
corepack enable
yarn
yarn dev
```
브라우저에서 http://localhost:8080 접속

스크립트
- `yarn dev`: 개발 서버(HMR)
- `yarn build`: 프로덕션 빌드(`dist/` 생성)
- `yarn preview`: 빌드 결과 로컬 미리보기
- `yarn lint`: ESLint 검사

프로젝트 구조
```text
src/
  components/      # UI 컴포넌트(shadcn/ui 포함)
  pages/           # 라우트(Index, NotFound)
  hooks/           # 재사용 훅(useMemos 등)
  lib/             # 유틸리티
  types/           # 공용 타입
  App.tsx, main.tsx
public/            # 정적 자산
index.html         # 앱 엔트리
vite.config.ts     # Vite 설정(포트 8080, @ 별칭)
tailwind.config.ts # Tailwind 설정
eslint.config.js   # ESLint 규칙
```

구성
- 포트: `vite.config.ts`에서 8080으로 설정
- 경로 별칭: `@` → `src` (Vite `resolve.alias`)
- 패키지 관리자: Yarn Berry(v4), PnP 미사용. `.yarnrc.yml`의 `nodeLinker: node-modules`로 표준 `node_modules` 사용

데이터 & 개인정보
- 메모는 `localStorage`의 `memos` 키로 저장됩니다(`src/hooks/useMemos.ts`). 브라우저 저장소를 지우면 데이터가 초기화됩니다.

테스트
- 기본 테스트 설정은 없습니다. 필요 시 Vitest + React Testing Library(`*.test.ts[x]`) 도입을 권장합니다.

기여
- 구조/스타일/커밋/PR 가이드는 `AGENTS.md`를 참고하세요.

라이선스
- 배포를 원하면 LICENSE 파일을 추가하세요. 개인 사용 시 생략 가능합니다.
