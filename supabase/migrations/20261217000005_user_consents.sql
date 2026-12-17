create table public.user_consents (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  document    text not null,
  version     text not null,
  accepted_at timestamptz not null default now(),
  constraint user_consents_document check (document in ('terms', 'privacy')),
  constraint user_consents_version_len check (char_length(version) between 1 and 20),
  constraint user_consents_unique unique (user_id, document, version)
);

alter table public.user_consents enable row level security;
revoke all on public.user_consents from anon, authenticated;
grant select on public.user_consents to authenticated;

create policy "user_consents: owner read"
  on public.user_consents for select to authenticated
  using (user_id = auth.uid());

-- Sign-up trigger now also records consent when the form sends a terms_version
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_free_plan uuid;
  v_terms text;
begin
  insert into public.profiles (id) values (new.id);
  insert into public.user_roles (user_id, role) values (new.id, 'seller');

  select id into v_free_plan from public.plans where name = 'Free' limit 1;
  if v_free_plan is not null then
    insert into public.subscriptions (seller_id, plan_id, status)
    values (new.id, v_free_plan, 'active');
  end if;

  insert into public.seller_notification_preferences (seller_id) values (new.id);

  v_terms := left(coalesce(new.raw_user_meta_data ->> 'terms_version', ''), 20);
  if v_terms <> '' then
    insert into public.user_consents (user_id, document, version)
    values (new.id, 'terms', v_terms), (new.id, 'privacy', v_terms);
  end if;

  return new;
end;
$$;
