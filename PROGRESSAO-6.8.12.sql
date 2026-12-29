-- OPCIONAL. Ranking global por Xunk, modo e temporada a partir dos registros
-- de perfil salvos. Nenhum save ou política de RLS é alterado.
begin;
create or replace function public.aira_progress_rank_v1(rank_kind text,filter_id integer)
returns table(position_no bigint,pid text,nickname text,points bigint,wins bigint,kills bigint,played bigint)
language sql stable security definer set search_path = '' as $$
 with permitted as (
  select data::jsonb as p
  from public.aira_saves
  where slot='profile' and auth.uid() is not null
   and ((rank_kind='hero' and filter_id between 0 and 80 and filter_id<>35)
     or (rank_kind='mode' and filter_id in (1,2,3,5,7,8,13,18,19,20,22,24))
     or (rank_kind='season' and filter_id between 1 and 10000))
   and data::jsonb->>'accountId' ~ '^AIRA-[A-Z0-9]{5}[.][A-Z0-9]{5}$'
 ), raw as (
  select p->>'accountId' as pid,left(coalesce(p->>'name','Jogador'),22) as nickname,
   p#>array['progression6812','stats',rank_kind,filter_id::text] as r
   from permitted
 ), scored as (
  select raw.pid,raw.nickname,
   case when r->>'points' ~ '^[0-9]{1,10}$' then (r->>'points')::bigint else 0 end as points,
   case when r->>'wins' ~ '^[0-9]{1,10}$' then (r->>'wins')::bigint else 0 end as wins,
   case when r->>'kills' ~ '^[0-9]{1,10}$' then (r->>'kills')::bigint else 0 end as kills,
   case when r->>'played' ~ '^[0-9]{1,10}$' then (r->>'played')::bigint else 0 end as played
   from raw where jsonb_typeof(r)='object'
 ), rows as (
  select distinct on (scored.pid) scored.* from scored where scored.played>0
  order by scored.pid,scored.points desc,scored.wins desc,scored.kills desc
 )
 select row_number() over(order by rows.points desc,rows.wins desc,rows.kills desc,rows.pid),
 rows.pid,rows.nickname,rows.points,rows.wins,rows.kills,rows.played
 from rows order by rows.points desc,rows.wins desc,rows.kills desc,rows.pid limit 50;
$$;
revoke all on function public.aira_progress_rank_v1(text,integer) from public,anon;
grant execute on function public.aira_progress_rank_v1(text,integer) to authenticated;
notify pgrst,'reload schema';
commit;
