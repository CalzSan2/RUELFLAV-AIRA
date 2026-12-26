-- Execute uma vez no editor SQL do projeto Supabase do AIRA.
-- Apenas campos do perfil público de jogador, sem leitura direta de saves alheios.
begin;
create or replace function public.aira_players57(start_at integer default 0, term text default '')
returns table (pid text, nickname text, trophies bigint, hero integer, clan text, wins bigint, played bigint, position_no bigint)
language sql stable security definer set search_path = '' as $$
 with profiles as (
   select data::jsonb as p from public.aira_saves
   where slot = 'profile' and auth.uid() is not null
 ), safe as (
   select p->>'accountId' as who, left(p->>'name',16) as nick,
     case when p->>'trophies' ~ '^[0-9]{1,15}$' then (p->>'trophies')::bigint else 0 end as cups,
     case when p->>'hero' ~ '^[0-9]{1,2}$' then (p->>'hero')::integer else 0 end as xunk,
     left(p->>'clan',16) as team,
     case when p#>>'{all,wins}' ~ '^[0-9]{1,15}$' then (p#>>'{all,wins}')::bigint else 0 end as victories,
     case when p#>>'{all,games}' ~ '^[0-9]{1,15}$' then (p#>>'{all,games}')::bigint else 0 end as games
   from profiles where p->>'accountId' ~ '^AIRA-[A-Z0-9]{5}[.][A-Z0-9]{5}$'
 ), ranked as (
   select *,row_number() over(order by cups desc,who) as place from safe
 )
 select * from ranked where strpos(lower(coalesce(nick,'') || ' ' || who),lower(left(coalesce(term,''),32)))>0
 order by place limit 51 offset greatest(0,start_at);
$$;
revoke all on function public.aira_players57(integer,text) from public,anon;
grant execute on function public.aira_players57(integer,text) to authenticated;
notify pgrst,'reload schema';
commit;
