-- OPCIONAL: troféus de todos os integrantes do clã, inclusive offline.
-- A RPC lê somente ID, nome público, cargo e troféus. Não altera as tabelas, RLS ou saves.
begin;
create or replace function public.aira_clan_trophies_v1(clan_id text)
returns table(pid text,nickname text,member_role text,trophies bigint)
language sql stable security definer set search_path = '' as $$
 with caller as (
  select data::jsonb as p from public.aira_saves
   where slot='profile' and user_id=auth.uid() and auth.uid() is not null
   and clan_id ~ '^AIRA-C-[A-Z0-9]{7}$' and data::jsonb->>'clanId'=clan_id
   limit 1
 ), leader as (
  select s.data::jsonb as p,c.p->>'accountId' as caller_id
   from public.aira_saves s cross join caller c
   where s.slot='profile' and s.data::jsonb->>'clanId'=clan_id
   and s.data::jsonb->>'accountId'=c.p#>>array['clanData',clan_id,'leader']
   and s.data::jsonb->>'accountId'=s.data::jsonb#>>array['clanData',clan_id,'leader']
   and jsonb_typeof(s.data::jsonb#>array['clanData',clan_id,'members'])='object'
   and (s.data::jsonb#>array['clanData',clan_id,'members']) ? (c.p->>'accountId')
   limit 1
 ), roster as (
  select m.key as who,left(m.value,16) as label,
   case when m.key=l.p->>'accountId' then 'Líder'
        when l.p#>>array['clanData',clan_id,'captains',m.key]='true' then 'Capitão'
        else 'Membro' end as role
   from leader l cross join lateral jsonb_each_text(l.p#>array['clanData',clan_id,'members']) m
   where m.key ~ '^AIRA-[A-Z0-9]{5}[.][A-Z0-9]{5}$' order by m.key limit 50
 )
 select r.who,coalesce(nullif(left(member.p->>'name',16),''),r.label,'Membro'),r.role,
  case when member.p->>'trophies' ~ '^[0-9]{1,15}$' then (member.p->>'trophies')::bigint else null end
 from roster r left join lateral (
  select s.data::jsonb as p from public.aira_saves s where s.slot='profile'
   and s.data::jsonb->>'accountId'=r.who and s.data::jsonb->>'clanId'=clan_id limit 1
 ) member on true order by case r.role when 'Líder' then 0 when 'Capitão' then 1 else 2 end,r.who;
$$;
revoke all on function public.aira_clan_trophies_v1(text) from public,anon;
grant execute on function public.aira_clan_trophies_v1(text) to authenticated;
notify pgrst,'reload schema';
commit;
