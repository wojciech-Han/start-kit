# Start Kit

Next.js 16 (App Router), Tailwind CSS 4, shadcn/ui, Supabase, Lucide React로 구성한 모던 웹 스타터킷입니다.
인증은 포함하지 않으며, 인증은 추후 Supabase Auth 등을 붙이는 것을 전제로 합니다.

## 기술 스택

| 영역 | 사용 기술 |
| --- | --- |
| 프레임워크 | Next.js 16 (App Router, Cache Components) |
| 스타일 | Tailwind CSS 4, shadcn/ui (base-nova), `tw-animate-css` |
| 아이콘 | Lucide React |
| 백엔드 | Supabase (`@supabase/ssr`, `@supabase/supabase-js`) |
| 폼/검증 | React Hook Form, Zod 4, `@hookform/resolvers` |
| 테마 | next-themes (라이트/다크/시스템) |
| 알림 | Sonner |
| 로깅 | pino (`lib/logger.ts`) |

## 시작하기

```bash
npm install
cp .env.example .env.local   # Supabase 값 입력 (선택: 미설정 시 샘플 데이터로 동작)
npm run dev
```

### 스크립트

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript 타입 검사 |

## 환경변수

`.env.example` 참고. 두 값이 모두 있어야 Supabase를 사용합니다.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `LOG_LEVEL` (선택)

값이 없으면 대시보드는 샘플 데이터를 보여주고, 설정 저장은 안내 메시지와 함께 막힙니다.

## Supabase 설정

`supabase/migrations/20261218000000_create_starter_tables.sql`을 Supabase SQL Editor에서 실행하면
`items`(대시보드 목록), `app_settings`(사이트 설정) 테이블과 RLS 정책이 생성됩니다.

> 현재 정책은 `anon` 역할에 쓰기 권한을 주는 **스타터용 예제**입니다. 운영 전에는 인증을 붙이고 정책을 `authenticated` 기준으로 제한하세요.

## 폴더 구조

```
app/
  layout.tsx                 # 루트: 폰트, 테마 프로바이더, 토스터
  (marketing)/               # 랜딩 (헤더 + 푸터 레이아웃)
    page.tsx
  (dashboard)/dashboard/     # 대시보드 (사이드바 + 헤더 레이아웃)
    page.tsx                 # 개요
    settings/                # 설정 폼 + Server Action
components/
  ui/                        # shadcn/ui 컴포넌트
  layout/                    # 헤더, 푸터, 사이드바, 네비게이션 설정(nav-config.ts)
  landing/                   # 히어로, 기능 섹션
  dashboard/                 # 설정 폼
  theme-provider.tsx, theme-toggle.tsx
lib/
  env.ts                     # Zod 기반 환경변수 검증
  logger.ts                  # pino 로거
  supabase/{client,server}.ts
  data/                      # 데이터 로더 (Supabase → 샘플 폴백)
  validations/               # Zod 스키마 (클라이언트/서버 공용)
supabase/migrations/         # 샘플 테이블 SQL
```

## 자주 쓰는 작업

- **shadcn 컴포넌트 추가**: `npx shadcn@latest add <name>`
- **대시보드 메뉴 추가**: `components/layout/nav-config.ts`의 `dashboardNav` 배열에 항목 추가 후 `app/(dashboard)/dashboard/<name>/page.tsx` 생성
- **폼 추가**: `lib/validations/`에 스키마 작성 → `useForm({ resolver: zodResolver(schema) })` → 서버 액션에서 같은 스키마로 재검증

## 인증 추가 가이드 (예정)

1. `@supabase/ssr`로 세션 갱신용 `proxy.ts`를 추가합니다 (Next 16에서 `middleware`는 `proxy`로 이름이 바뀌었습니다).
2. 쿠키 기반 서버 클라이언트(`lib/supabase/server.ts`)로 `getUser()`를 호출해 보호 라우트를 제한합니다.
3. 마이그레이션의 `anon` 정책을 `authenticated` + `user_id` 조건으로 바꿉니다.
