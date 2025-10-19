# 📝 메모앱 (Expo) + 개인 사이트 연동 PRD / 기획서
_작성일: 2025-10-19 10:13 (Asia/Seoul)_  
_버전: v0.9 (초안)_

---

## 0. 한줄 요약
**오프라인 우선(offline-first) 메모앱**을 Expo(React Native)로 구현하고, **개인 사이트**(Next.js 추정)와 **양방향 동기화/공유**를 제공한다. **빠른 입력·검색·태그·핀·체크리스트·이미지/음성 첨부**를 MVP 범위로 포함하고, **엔드투엔드 암호화(E2EE)** 옵션과 **공개 메모 퍼블리시** 기능으로 개인 브랜드/포트폴리오 연동을 강화한다.

---

## 1. 목표 및 비전
- **목표**: 번거롭지 않은 캡처·정리·검색을 통해 개인 생산성 향상. 개인 사이트와의 연동으로 **지식 공개/아카이빙**을 원클릭으로 지원.
- **핵심 가치**
  - ⚡ 즉시성: 1초 내 새 메모 작성 화면 진입
  - 🔍 강력한 검색: 제목/본문/태그/체크리스트/첨부까지 통합 검색
  - 🔒 프라이버시: 로컬 우선 저장 + 선택적 동기화 + E2EE(옵션)
  - 🌐 퍼블리시: 선택한 메모를 개인 사이트(블로그/노트)로 공개
- **성공 지표 (v1 기준)**
  - D7 유지율 40%+
  - 1일 평균 메모 작성 3개+
  - 검색 기능 재사용률 60%+
  - 공개 퍼블리시 메모/주 2건+

---

## 2. 대상 사용자 & 주요 시나리오
- **페르소나**
  1) 개발자/메이커: 코드 스니펫, 회의 메모, TODO, 아이디어 정리  
  2) 창작자/마케터: 카피 초안, 해시태그, 포스트 아이디어, 링크 스크랩  
  3) 학생/학습자: 요약 노트, 플래시카드, 음성 강의 캡처

- **Top 시나리오**
  - S1. 앱 실행 → 새 메모 → 태그/핀 설정 → 저장 (3 탭 이내)
  - S2. 전체 검색 → 최근 수정순 정렬 → 키워드 하이라이트 미리보기
  - S3. 체크리스트 항목 추가/완료 → 완료 항목 숨기기 토글
  - S4. 이미지/음성 첨부 → 텍스트 변환(선택) → 본문 병합
  - S5. 특정 메모를 공개로 전환 → 개인 사이트에 퍼블리시 → 미리보기/링크 복사
  - S6. 네트워크 끊김 상태에서 작성/편집 → 온라인 시 자동 동기화

---

## 3. 범위 (Scope)

### 3.1 MVP (v0.1)
- 메모 CRUD (제목, 본문, 태그, 핀, 체크리스트, 북마크 링크, 생성/수정일)
- 첨부: 이미지(카메라/앨범), 음성 녹음 (최대 5분)
- 빠른 검색(제목·본문·태그·체크리스트 텍스트 인덱싱)
- 오프라인 우선: 로컬 DB(SQLite) 지속 저장, 네트워크 시 동기화
- 개인 사이트 연동: **공개 메모 퍼블리시**(비공개/공개/비밀번호공개)
- 단일 기기 로그인(이메일 로그인 or OAuth - 구글)
- 기본 백업/복원(로컬 → 파일로 내보내기/가져오기 .json/.zip)
- 다크모드, 한국어/영어 i18n
- 기본 보안: 앱 잠금(생체인증/패스코드), **선택적 E2EE**(메모 본문 암호화)

### 3.2 v1.1 ~ v1.2 (확장)
- 리마인더/알림(메모에 시간/위치 기반 알림)
- 내부 링크(@메모): 양방향 링크/백링크
- 템플릿(회의록, 블로그 초안, 일일 회고 등)
- 웹 클리퍼(모바일 공유 시트 확장)
- 협업(읽기 전용 공유 링크, 에디터 권한 초대)
- 첨부 OCR/음성 STT(장문은 서버 변환)

---

## 4. 정보 구조 & 데이터 모델 (초안)

### 4.1 핵심 엔티티
- **Note**
  - `id: string`
  - `title: string`
  - `content: string` (Markdown 저장 권장)
  - `tags: string[]`
  - `pinned: boolean`
  - `checklist: Array<{ id: string, text: string, done: boolean, order: number }>`
  - `links: Array<{ label?: string, url: string }>`
  - `attachments: Array<AttachmentRef>`
  - `visibility: 'private' | 'public' | 'protected'`
  - `passwordHint?: string` (protected일 때)
  - `createdAt: ISOString`
  - `updatedAt: ISOString`
  - `deletedAt?: ISOString` (소프트 삭제)
  - `encrypted?: boolean` (본문/첨부 암호화 여부)
  - `deviceRevision: number` (충돌 해결용)
- **AttachmentRef**
  - `id: string`
  - `type: 'image' | 'audio' | 'file'`
  - `uri: string` (file:// or https://)
  - `size: number`
  - `mime: string`
  - `width?: number, height?: number, durationSec?: number`
  - `hash?: string` (중복 방지/무결성)

### 4.2 인덱싱 & 검색
- 로컬: SQLite FTS5(가능 시)로 title/content/tag 토큰화
- 서버: Postgres + trigram/tsvector(선택)로 전문 검색

### 4.3 동기화 전략
- **CRDT 단순화/Last-Write-Wins** 혼합: 우선은 필드 레벨 LWW + revision counter
- 충돌 발생 시: 사용자에게 병합 UI(변경 diff) 제공(차기 버전)

---

## 5. 시스템 아키텍처

### 5.1 클라이언트 (Expo)
- **React Native + TypeScript + Expo**
- 저장소: `expo-sqlite` 또는 `expo-sqlite-next` (MVP), 대안 `WatermelonDB`/`Realm`
- 보안: `expo-secure-store`(암호/키), 선택 E2EE(Key Derivation PBKDF2/Argon2, AES-GCM)
- 미디어: `expo-camera`, `expo-image-picker`, `expo-av`
- 파일: `expo-file-system`
- 알림: `expo-notifications`
- 네트워킹: `expo-router`(탭/스택), `react-query` 데이터 동기화
- 상태: lightweight(Zustand/Jotai) + React Query 캐시
- UI: NativeWind/Tailwind-React-Native or RN Paper

### 5.2 서버 (개인 사이트 연동)
- **대안 A. Next.js API Routes + Postgres (Prisma)**
  - Auth: NextAuth(구글/이메일) + JWT/세션
  - 업로드: R2/S3 호환 스토리지(이미지/음성)
  - 공개 페이지: `/notes/[slug]` 정적/ISR
- **대안 B. Supabase**
  - Auth + DB + Storage + Edge Functions
  - Row Level Security로 사용자 데이터 보호
- **대안 C. Render/Cloudtype의 Node API + Postgres**
  - 단순 REST/GraphQL 서버

> **권장**: 개인 사이트가 Next.js이면 **대안 A**가 자연스러움. MVP는 **토큰 기반 간단 REST**부터.

### 5.3 API 계약 (초안)
- `POST /api/notes` — 새 노트 생성
- `GET /api/notes?cursor&query&tag&sort` — 목록/검색
- `GET /api/notes/:id` — 상세
- `PATCH /api/notes/:id` — 수정
- `DELETE /api/notes/:id` — 소프트삭제
- `POST /api/notes/:id/publish` — 공개/보호 전환
- `PUT /api/attachments/:id` — 업로드(사전서명 URL)

**예시 스키마** (요약):
```http
POST /api/notes
Content-Type: application/json
{
  "title": "회의 메모",
  "content": "# 오늘 안건...",
  "tags": ["work","meeting"],
  "pinned": true,
  "visibility": "private",
  "encrypted": false
}
→ 201 {"id": "note_abc", "slug": "hoiui-memo"}
```

---

## 6. UX 플로우 & 화면 설계 (텍스트 와이어프레임)

### 6.1 네비게이션
- 하단 탭: **홈** | **검색** | **새 메모** | **태그** | **설정**

### 6.2 주요 화면
- **홈**
  - [검색바] [필터: 전체/핀/최근/태그]
  - [메모 카드 리스트] 제목 · 본문 미리보기 · 태그칩 · 수정일 · 핀아이콘
  - (+) FAB: 새 메모
- **메모 편집**
  - 제목 입력
  - Markdown 에디터(간단 툴바: B/I/헤더/코드/체크리스트/리스트/링크)
  - 첨부(이미지/음성) · 태그 추가 · 핀 · 공개/보호 전환
  - 저장/동기화 상태 배지(오프라인시 회색 점)
- **검색**
  - 최근 검색어/추천 태그
  - 결과 정렬: 최신/제목/핀/태그 우선
- **설정**
  - 로그인/로그아웃, 동기화 상태, 백업/복원, 앱 잠금, E2EE 키 설정, 테마

---

## 7. 보안/개인정보
- **로컬 우선 저장**: 네트워크 없어도 전 기능 작동
- **선택적 E2EE**: 개인 키로 본문/첨부 암호화(서버는 암호문 보관)
- 전송 구간 TLS, 비공개/보호 메모는 개인 사이트에서 noindex 처리
- 감사 로그(퍼블리시/가져오기/내보내기 기록)
- PII 최소화: 이메일 외 추가 PII 저장 지양

---

## 8. 성능/품질/모니터링
- 성능: 첫 렌더 < 800ms, 검색 응답 < 200ms(로컬)
- 안정성: 크래시율 < 0.5%
- 모니터링: Sentry(클라이언트/서버), 로그 샘플링
- 분석: privacy-friendly(umami/posthog self-host) 이벤트(작성, 검색, 퍼블리시)

---

## 9. 테스트 전략
- 단위: 노트 리듀서/동기화 머지 로직, 파서
- 통합: API 계약, 인증 흐름
- E2E: 앱 실행→작성→첨부→검색→퍼블리시 시나리오
- 회귀: 스키마 이관/동기화 충돌 케이스

---

## 10. 마일스톤 & WBS (6주 MVP 예시)

### W1: 기초 세팅
- [ ] Expo + TS + eslint/prettier/tsconfig
- [ ] expo-router, Zustand/React Query, NativeWind
- [ ] SQLite 스키마, 마이그레이션 래퍼

### W2: 메모 CRUD/검색
- [ ] 에디터(마크다운 최소 툴바)
- [ ] 태그/핀/체크리스트
- [ ] FTS/인덱싱, 리스트/정렬

### W3: 첨부/보안
- [ ] 이미지/음성 첨부, 파일 저장
- [ ] 앱 잠금(생체/패스)
- [ ] E2EE(옵션) — 본문 암복호화 MVP

### W4: 동기화/백엔드
- [ ] Next.js API 기동(Prisma/Postgres) 또는 Supabase
- [ ] 로그인(구글/이메일), 토큰 교환
- [ ] LWW 기반 동기화, 충돌 기본 처리

### W5: 퍼블리시/개인 사이트
- [ ] 공개/보호 전환 API
- [ ] `/notes/[slug]` 렌더링 + OG 이미지
- [ ] 공유 링크/미리보기

### W6: QA/디자인/출시 준비
- [ ] 다국어/다크모드
- [ ] 크래시/성능 개선
- [ ] 플레이스토어/앱스토어 준비(EAS/내부테스트)

---

## 11. 기술 스택 & 라이브러리
- **Expo**: expo-router, expo-sqlite, expo-secure-store, expo-notifications, expo-av, expo-image-picker, expo-file-system
- **상태/데이터**: React Query, Zustand/Jotai
- **서버**: Next.js(API Routes), Prisma, Postgres, Storage(S3/R2), NextAuth
- **대안**: Supabase(빠른 MVP) / Render/Cloudtype 배포
- **유틸**: date-fns, zod(검증), marked/remark(마크다운), luxon(시간대)

---

## 12. 통합 포인트 (개인 사이트)
- 임베드 위젯: `<iframe src="/notes/[slug]/embed" />`
- SEO: 공개 메모만 index, canonical + OG 메타
- 커스텀 도메인: `notes.sangheon.dev/slug`
- Webhook: 퍼블리시/업데이트 시 정적 리빌드 트리거(Next ISR/Purge)

---

## 13. 리스크 & 대응
- **동기화 충돌**: LWW로 시작, v1.2에 병합 UI
- **암호화 성능**: 긴 문서/대용량 첨부는 부분 암호화 + 백그라운드 처리
- **스토어 심사**: 음성/파일 권한 안내/프롬프트 엄격 준수
- **마이그레이션**: 로컬 DB 스키마 버저닝

---

## 14. 릴리즈/운영
- 빌드: EAS Build/Submit, 내부 테스트 트랙
- 피처 플래그: 원격 구성(긴급 비활성화)
- 백업 정책: 사용자 주도 + 주기적 서버 스냅샷
- SLA(개인 서비스): 가용성 모니터링(UPTIME) 알림

---

## 15. 부록

### 15.1 폴더 구조(앱)
```
apps/memo
├─ app/                 # expo-router
│  ├─ (tabs)/
│  │  ├─ index.tsx     # 홈
│  │  ├─ search.tsx
│  │  ├─ new.tsx
│  │  └─ settings.tsx
│  └─ note/[id].tsx
├─ components/
├─ lib/
│  ├─ db/sqlite.ts
│  ├─ crypto/e2ee.ts
│  ├─ sync/client.ts
│  └─ storage/files.ts
├─ hooks/
├─ state/
├─ types/
└─ i18n/
```

### 15.2 간단 타입
```ts
export type Note = {
  id: string; title: string; content: string;
  tags: string[]; pinned: boolean;
  checklist: { id: string; text: string; done: boolean; order: number; }[];
  links: { label?: string; url: string; }[];
  attachments: AttachmentRef[];
  visibility: 'private' | 'public' | 'protected';
  passwordHint?: string;
  createdAt: string; updatedAt: string; deletedAt?: string;
  encrypted?: boolean; deviceRevision: number;
};
```

### 15.3 API 에러 규격
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "title required", "field": "title" } }
```

### 15.4 수용 기준 (Acceptance)
- [ ] 오프라인 상태에서 메모 작성/수정 가능하고, 온라인 복귀 시 서버와 동기화된다.
- [ ] 제목/본문/태그/체크리스트/첨부 검색이 동작한다.
- [ ] 공개 전환 시 개인 사이트에서 상세 페이지가 생성되고 공유 가능한 링크가 제공된다.
- [ ] 앱 잠금/생체인증이 동작한다.
- [ ] 1000개 메모/100MB 첨부에서도 리스트/검색이 원활하다.

---

## 16. 다음 단계(제안)
1) **MVP 브랜치 생성** → Expo 템플릿 세팅  
2) SQLite 스키마/CRUD 구현 → 리스트/검색  
3) Next.js API 최소셋 → 로그인/동기화  
4) 퍼블리시 페이지/임베드 → SEO/OG  
5) QA/내부 배포 → 피드백 반영