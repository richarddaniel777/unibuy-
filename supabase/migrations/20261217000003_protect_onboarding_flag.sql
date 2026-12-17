-- UniBuy migration: stop signed-in users from resetting a completed onboarding
-- Already applied manually in the Supabase SQL Editor.

create or replace function public.protect_onboarding_flag()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- A signed-in user (API request) can never undo a completed onboarding.
  -- The SQL Editor and the service role have no auth.uid(), so admin resets still work.
  if old.onboarding_completed and not new.onboarding_completed and auth.uid() is not null then
    raise exception 'Onboarding cannot be reset' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger profiles_protect_onboarding_flag
  before update of onboarding_completed on public.profiles
  for each row execute function public.protect_onboarding_flag();
