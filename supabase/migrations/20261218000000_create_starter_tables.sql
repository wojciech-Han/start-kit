-- 스타터킷 샘플 테이블
-- 주의: 인증을 도입하기 전까지 정책은 anon(공개) 접근을 허용합니다.
-- 인증 추가 후에는 `to anon` 정책을 `to authenticated` 및 user_id 기준으로 제한하세요.

-- 1) 대시보드 항목
create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  status text not null default 'active' check (status in ('active', 'archived')),
  created_at timestamptz not null default now()
);

alter table public.items enable row level security;

drop policy if exists "items: anon can read" on public.items;
create policy "items: anon can read"
  on public.items for select
  to anon
  using (true);

-- 2) 사이트 설정 (단일 행, id = 1)
create table if not exists public.app_settings (
  id int primary key check (id = 1),
  site_name text not null,
  contact_email text not null,
  description text,
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;

drop policy if exists "app_settings: anon can read" on public.app_settings;
create policy "app_settings: anon can read"
  on public.app_settings for select
  to anon
  using (true);

drop policy if exists "app_settings: anon can write (starter only)" on public.app_settings;
create policy "app_settings: anon can write (starter only)"
  on public.app_settings for insert
  to anon
  with check (id = 1);

drop policy if exists "app_settings: anon can update (starter only)" on public.app_settings;
create policy "app_settings: anon can update (starter only)"
  on public.app_settings for update
  to anon
  using (id = 1)
  with check (id = 1);

-- 샘플 항목 시드 (재실행해도 중복되지 않도록 items가 비어 있을 때만 삽입)
insert into public.items (name, status)
select v.name, v.status
from (values
  ('첫 번째 프로젝트', 'active'),
  ('디자인 시스템 정리', 'active'),
  ('이전 릴리스 문서', 'archived')
) as v(name, status)
where not exists (select 1 from public.items);
