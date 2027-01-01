-- Read-only aggregate of the existing tournament907 champion awards ledger.
-- Separate RPC: does not alter existing public ranking/profile contracts,
-- disclose campaign history or change user balances/progression.
begin;
create or replace function public.aira_profile_cups917(player_id text)
returns jsonb
language sql stable security definer set search_path=pg_catalog,public as $$
  select jsonb_build_object('pid',s.data->>'accountId','cupWins',
    (select count(distinct lower(c->>'id'))
     from jsonb_array_elements(
       case when jsonb_typeof(s.data->'tournament907Champions')='array'
         then s.data->'tournament907Champions' else '[]'::jsonb end
     ) as c
     where jsonb_typeof(c->'id')='string' and (c->>'id') ~* '^[a-f0-9]{24,36}$'))
  from public.aira_saves s
  where auth.uid() is not null
    and player_id ~ '^AIRA-[A-Z0-9]{5}\.[A-Z0-9]{5}$'
    and s.slot='profile' and s.data->>'accountId'=player_id
  order by s.user_id
  limit 1
$$;
revoke all on function public.aira_profile_cups917(text) from public,anon;
grant execute on function public.aira_profile_cups917(text) to authenticated;
commit;
