# Expo 메모앱 TODO (Phase 기반)

> 참고: `prompts/Expo_MemoApp_PRD_ko.md` (MVP + 확장 범위)

## Phase 0 — 킥오프/환경 구성
- [x] Node 18+ 설치 및 Corepack 활성화(`corepack enable`), Yarn Berry(v4) + node-modules 링크 확인(`.yarnrc.yml`) (Node v22.18.0, Corepack enabled, node-modules linker 확인)
- [x] 새 Expo 앱 부트스트랩: `npx create-expo-app worklife-memo-expo --template` (TypeScript) (`worklife-memo-expo/` 생성 완료)
- [x] 패키지 기본 설정: ESLint/Prettier, `tsconfig.json`(strict), `app.json`/`eas.json` 초기화 (config 파일 추가 및 strict 모드 활성)
- [x] 프로젝트 네이밍/앱 아이디 설정(예: `com.yourname.worklifememo`) (`Worklife Memo`, `com.sangheon.worklifememo` 설정)

## Phase 1 — 네비게이션/테마/UI 베이스
- [ ] `expo-router` 도입: 탭(홈/검색/새 메모/태그/설정) + 스택 구조
- [ ] 다크모드 지원(`useColorScheme`) 및 기본 테마 토큰 정의
- [ ] 디자인 시스템 선택 및 적용: NativeWind(Tailwind RN) 또는 React Native Paper
- [ ] 공통 컴포넌트(버튼, 인풋, 배지, 토스트) 스캐폴딩

## Phase 2 — 데이터 모델/저장소
- [ ] 도메인 모델 정의: `Note`, `AttachmentRef` (PRD 스키마 반영)
- [ ] `expo-sqlite` 세팅 및 스키마 생성(마이그레이션 유틸 포함)
- [ ] CRUD 리포지토리 작성(노트/첨부), `deviceRevision`/소프트삭제 필드 반영
- [ ] 검색 인덱스 전략 설계(가능 시 FTS5, 미지원 시 LIKE 토큰화)

## Phase 3 — 노트 CRUD 화면(MVP 코어)
- [ ] 홈 리스트(제목/본문 미리보기/태그칩/수정일/핀 표시)
- [ ] 작성/수정 화면(마크다운 친화 입력, 태그, 핀, 체크리스트)
- [ ] 체크리스트(추가/완료/삭제, 완료 항목 숨기기 토글)
- [ ] 삭제/복구(소프트 삭제 기반) UX
- [ ] 정렬: 최신 수정순, 핀 우선

## Phase 4 — 검색/태그/핀
- [ ] 통합 검색(제목/본문/태그/체크리스트 텍스트)
- [ ] 태그 필터링 및 태그 관리 UX
- [ ] 핀 토글/핀 정렬 고도화

## Phase 5 — 첨부(이미지/음성)
- [ ] 이미지: `expo-image-picker`/카메라, 썸네일/메타 저장, 갤러리 권한 처리
- [ ] 음성: `expo-av` 녹음/재생, 길이 제한(예: 5분), 메타 저장
- [ ] 파일 시스템: `expo-file-system` 경로/정리 정책, 저장 용량 보호

## Phase 6 — 공개 퍼블리시/동기화 기반
- [ ] 노트 공개 상태(`private | public | protected`) 필드/UX 반영
- [ ] 퍼블리시/동기화 설계 전제: 기존 웹사이트(대시보드) API 사용(앱 내 서버 없음)
- [ ] 웹사이트 API 엔드포인트 확인 및 `.env` 템플릿 작성(`API_BASE_URL` 등)

## Phase 7 — 백업/복원
- [ ] 내보내기: 로컬 DB/첨부 메타 → `.json`(또는 `.zip`)
- [ ] 가져오기: 구조 검증/중복 병합/무결성 검사
- [ ] 공유/파일 접근 권한 UX

## Phase 8 — 국제화/접근성/성능
- [ ] i18n(ko/en) 리소스 및 런타임 전환
- [ ] 접근성 라벨/포커스/히트영역 점검
- [ ] 성능 예산: 첫 렌더 < 800ms, 리스트 가상화 검토

## Phase 9 — 보안
- [ ] 앱 잠금(생체인증/패스코드)
- [ ] 선택적 E2EE(본문/첨부 AES-GCM) 키 관리(UI/안내 포함)

## Phase 10 — 확장(v1.1~)
- [ ] 리마인더/알림(`expo-notifications`) 시간/위치 트리거
- [ ] 내부 링크(@메모) + 백링크 뷰
- [ ] 템플릿(회의록/블로그 초안/일일 회고)
- [ ] 공유 시트(웹 클리퍼) 초안
- [ ] OCR/음성 STT(장문 서버 변환 고려)
- [ ] 협업(읽기 전용 링크/편집 권한 초대) 초안

## Phase 11 — 품질/배포
- [ ] 오류 추적: Sentry 연동(릴리스 태그)
- [ ] 분석: 최소 이벤트(작성/검색/퍼블리시) 익명 수집
- [ ] EAS 빌드/프로파일 생성, 스토어 준비 체크리스트
- [ ] 성능/회귀 테스트 스모크 플로우 정의

## Phase 12 — 외부 대시보드/API 연동 + 로그인 동기화
- [ ] 외부 API 기본 설정: `BASE_URL`, 버전, 시간동기(서버시간 헤더) 처리
- [ ] 인증 플로우: 이메일/구글 중 선택(토큰 SecureStore 저장), 자동 로그인/리프레시
- [ ] 동기화 큐(outbox/inbox): 오프라인 중 생성/수정/삭제를 큐잉 → 온라인 시 업로드 후 서버 스냅샷 다운로드
- [ ] 로그인 시 초기 동기화 순서: (1) 로컬 변경 업로드 → (2) 서버 데이터 풀 → (3) 필드 단위 LWW 병합 + 소프트삭제 준수
- [ ] 충돌 처리 UX: 최근 변경 하이라이트, 수동 병합(차기 버전 플래그)
- [ ] 로그아웃 정책: 로컬 데이터 유지(익명 워크스페이스) vs 사용자 선택 삭제 옵션 제공
- [ ] 대시보드 연동 확인: 퍼블리시/메타 동기화 API 콜 계약 재검토(권한/속도 제한/재시도)
 - [ ] 웹사이트 API 명세 확보(엔드포인트/파라미터/필드) 및 정합성 점검: 모바일 필수 필드/쿼리(`updatedSince`, `cursor`) 반영 계획 수립
 - [ ] API 클라이언트: 경량 래퍼 작성(fetch/axios) — 에러 포맷, 백오프/재시도 포함
 - [ ] CORS/Origin 설정 점검: Expo Dev/실기기, 앱 스킴 허용(HTTPS 강제)
 - [ ] 증분 동기화: 서버가 `ETag`/`If-None-Match` 또는 `updatedSince`를 제공하는지 확인하고 클라이언트 구현
 - [ ] 첨부 업로드: 사전서명 URL 플로우(요청→업로드→메타확정) 구현, 실패 시 재시도/리스타트
 - [ ] 퍼블리시: `visibility`, `publishedUrl/slug` 반영 및 대시보드 변경 수신 시 앱 갱신
 - [ ] 환경 구성: `API_BASE_URL`, `OAUTH_CLIENT_ID` 등 `.env.*` 분리, 빌드 채널별 주입
 - [ ] 레이트 리밋/오류: `429`/네트워크 오류 백오프 정책 및 토스트/배너 UX
 - [ ] (선택) 실시간 갱신: 서버 지원 시 Webhook/SSE/폴링 중 선택하여 최신화 주기 단축
