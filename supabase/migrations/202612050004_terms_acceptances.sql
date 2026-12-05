create table public.terms_acceptances (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  terms_version text not null check (terms_version ~ '^[a-z0-9][a-z0-9.-]{0,63}$'),
  accepted_at timestamptz not null default now(),
  primary key (user_id, terms_version)
);

alter table public.terms_acceptances enable row level security;

create policy terms_acceptances_read_own
  on public.terms_acceptances for select to authenticated
  using (user_id = (select auth.uid()));

create policy terms_acceptances_insert_own
  on public.terms_acceptances for insert to authenticated
  with check (user_id = (select auth.uid()));

-- 初回の同意日時を保持し、記録先と時刻は認証情報とDBの既定値で決定する。
revoke all on table public.terms_acceptances from public, anon, authenticated;
grant select on table public.terms_acceptances to authenticated;
grant insert (terms_version) on table public.terms_acceptances to authenticated;

create function public.load_terms_acceptance(p_terms_version text)
returns boolean
language sql stable security invoker set search_path = ''
as $$
  select exists (
    select 1 from public.terms_acceptances where terms_version = p_terms_version
  );
$$;

create function public.accept_terms(p_terms_version text)
returns boolean
language sql security invoker set search_path = ''
as $$
  insert into public.terms_acceptances (terms_version)
    values (p_terms_version) on conflict do nothing;
  select public.load_terms_acceptance(p_terms_version);
$$;

revoke all on function public.load_terms_acceptance(text), public.accept_terms(text) from public, anon;
grant execute on function public.load_terms_acceptance(text), public.accept_terms(text) to authenticated;
