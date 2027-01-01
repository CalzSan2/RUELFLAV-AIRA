-- AIRA 9.1.6: directory and authoritative clan membership.
-- Apply only after a backup and release approval. Existing names/ownership preserved.
begin;

create table if not exists public.aira_clans916 (
  id text primary key check (id ~ '^AIRA-C-[A-Z0-9]{7}$'),
  name text not null check (char_length(name) between 1 and 16),
  name_key text not null,
  owner_id uuid not null,
  leader_pid text not null,
  crest integer not null default 0,
  description text not null default '',
  notice text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists aira_clans916_name_idx on public.aira_clans916(name_key);
create table if not exists public.aira_clan_members916 (
  user_id uuid primary key,
  clan_id text not null references public.aira_clans916(id),
  pid text not null unique,
  captain boolean not null default false,
  joined_at timestamptz not null default now()
);
create index if not exists aira_clan_members916_clan_idx on public.aira_clan_members916(clan_id);
create table if not exists public.aira_clan_ops916 (
  user_id uuid not null, request_id text not null, action text not null,
  charged integer not null default 0,
  primary key(user_id,request_id)
);
alter table public.aira_clans916 enable row level security;
alter table public.aira_clan_members916 enable row level security;
alter table public.aira_clan_ops916 enable row level security;
revoke all on public.aira_clans916,public.aira_clan_members916,public.aira_clan_ops916 from anon,authenticated;

create or replace function public.aira_clan_key916(n text) returns text
language sql immutable set search_path=pg_catalog as $$
 select lower(regexp_replace(btrim(normalize(coalesce(n,''),NFKC)), '[[:space:]]+', ' ', 'g'))
$$;
-- Existing leaders are imported from verified self-owned profile entries.
-- No names/accounts/balances are deleted or renamed; old duplicate names remain legacy.
insert into public.aira_clans916(id,name,name_key,owner_id,leader_pid,crest,description,notice)
select distinct on (s.data->>'clanId') s.data->>'clanId',left(s.data->>'clan',16),
 public.aira_clan_key916(left(s.data->>'clan',16)),s.user_id,s.data->>'accountId',
 case when (s.data->'clanData'->(s.data->>'clanId')->>'crest') ~ '^[0-9]{1,2}$'
      then (s.data->'clanData'->(s.data->>'clanId')->>'crest')::integer else 0 end,
 left(coalesce(s.data->'clanData'->(s.data->>'clanId')->>'description',''),300),
 left(coalesce(s.data->'clanData'->(s.data->>'clanId')->>'notice',''),120)
from public.aira_saves s
where s.slot='profile' and s.data->>'clanId' ~ '^AIRA-C-[A-Z0-9]{7}$'
 and char_length(btrim(s.data->>'clan'))>0
 and s.data->>'accountId' ~ '^AIRA-[A-Z0-9]{5}\.[A-Z0-9]{5}$'
 and s.data->'clanData'->(s.data->>'clanId')->>'leader'=s.data->>'accountId'
order by s.data->>'clanId',s.user_id
on conflict(id) do nothing;

insert into public.aira_clan_members916(user_id,clan_id,pid,captain)
select distinct on (s.data->>'accountId') s.user_id,c.id,s.data->>'accountId',
 coalesce((l.data->'clanData'->c.id->'captains'->(s.data->>'accountId'))='true'::jsonb,false)
from public.aira_saves s join public.aira_clans916 c on c.id=s.data->>'clanId'
join public.aira_saves l on l.user_id=c.owner_id and l.slot='profile'
where s.slot='profile' and s.data->>'accountId' ~ '^AIRA-[A-Z0-9]{5}\.[A-Z0-9]{5}$'
and (s.user_id=c.owner_id or (l.data->'clanData'->c.id->'members') ? (s.data->>'accountId'))
order by s.data->>'accountId',(s.user_id=c.owner_id) desc,s.user_id
on conflict do nothing;

create or replace function public.aira_clan_snapshot916(cid text) returns jsonb
language sql stable security definer set search_path=pg_catalog,public as $$
 select jsonb_build_object('id',c.id,'name',c.name,'leader',c.leader_pid,'crest',c.crest,
 'description',c.description,'notice',c.notice,'memberCount',count(m.user_id),
 'members',coalesce(jsonb_object_agg(m.pid,left(coalesce(s.data->>'name','Membro'),16)) filter(where m.pid is not null),'{}'::jsonb),
 'captains',coalesce(jsonb_object_agg(m.pid,true) filter(where m.captain),'{}'::jsonb))
 from public.aira_clans916 c left join public.aira_clan_members916 m on c.id=m.clan_id
 left join public.aira_saves s on s.user_id=m.user_id and s.slot='profile'
 where c.id=cid and c.active group by c.id
$$;

create or replace function public.aira_clan_search916(p_term text) returns jsonb
language plpgsql stable security definer set search_path=pg_catalog,public as $$
declare q text:=public.aira_clan_key916(left(p_term,16));
begin
 if auth.uid() is null then raise exception 'Entre na sua conta.';end if;
 return coalesce((select jsonb_agg(row_to_json(x)) from (
   select c.id,c.name,c.leader_pid as leader,c.crest,c.description,
     (select count(*) from public.aira_clan_members916 m where m.clan_id=c.id) as "memberCount"
   from public.aira_clans916 c where c.active and (q='' or strpos(c.name_key,q)>0)
   order by case when c.name_key=q then 0 else 1 end,c.name_key,c.id limit 30
 )x),'[]'::jsonb);
end$$;

create or replace function public.aira_clan_get916() returns jsonb
language plpgsql stable security definer set search_path=pg_catalog,public as $$
declare u uuid:=auth.uid(); p jsonb; cid text; snapshot jsonb;
begin
 if u is null then raise exception 'Entre na sua conta.'; end if;
 select data into p from public.aira_saves where user_id=u and slot='profile';
 select clan_id into cid from public.aira_clan_members916 where user_id=u;
 snapshot:=public.aira_clan_snapshot916(cid);
 return jsonb_build_object('clan',snapshot,'revision',coalesce(p->'_airaClan916Rev','0'::jsonb),
 'serverGems',p->'gems','legacy',snapshot is null and coalesce(p->>'clan','')<>'' and not exists(select 1 from public.aira_clans916 where id=p->>'clanId'));
end$$;

-- Persist only the membership fields (and optional charge) inside the transaction.
create or replace function public.aira_clan_write916(u uuid,cid text,fee integer) returns void
language plpgsql security definer set search_path=pg_catalog,public as $$
declare p jsonb; c jsonb; d jsonb; rev bigint;
begin
 select data into p from public.aira_saves where user_id=u and slot='profile' for update;
 if p is null then raise exception 'Perfil não encontrado.';end if;
 if fee>0 then
  if coalesce(p->>'gems','') !~ '^[0-9]{1,12}$' or (p->>'gems')::bigint<fee then raise exception 'Você precisa de 500 Vandais.';end if;
  p:=jsonb_set(p,'{gems}',to_jsonb((p->>'gems')::bigint-fee));
 end if;
 rev:=case when coalesce(p->>'_airaClan916Rev','') ~ '^[0-9]{1,12}$' then (p->>'_airaClan916Rev')::bigint else 0 end;
 p:=jsonb_set(p,'{_airaClan916Rev}',to_jsonb(rev+1));
 if cid is null then
  p:=p||jsonb_build_object('clan','','clanId','','clanRoster','[]'::jsonb);
 else
  c:=public.aira_clan_snapshot916(cid);
  if c is null then raise exception 'Clã não encontrado.';end if;
  d:=coalesce(p->'clanData','{}'::jsonb);
  d:=jsonb_set(d,array[cid],coalesce(d->cid,'{}'::jsonb)||jsonb_build_object(
    'leader',c->'leader','crest',c->'crest','description',c->'description','notice',c->'notice',
    'members',c->'members','captains',c->'captains','messages',coalesce(d->cid->'messages','[]'::jsonb)),true);
  p:=p||jsonb_build_object('clan',c->'name','clanId',cid,'clanRoster','[]'::jsonb,'clanData',d);
 end if;
 perform set_config('aira.clan916_mutation','1',true);
 update public.aira_saves set data=p where user_id=u and slot='profile';
end$$;

-- One transactional mutation route: serialize each account and each clan.
create or replace function public.aira_clan_mutate916(p_action text,p_request text,p_id text default null,
 p_name text default null,p_crest integer default 0,p_player text default null,p_value text default null)
returns jsonb language plpgsql security definer set search_path=pg_catalog,public as $$
declare u uuid:=auth.uid(); p jsonb; pid text; cid text; c public.aira_clans916%rowtype; m public.aira_clan_members916%rowtype;
 n text; nk text; result jsonb; fee integer:=0; prior public.aira_clan_ops916%rowtype;
 target uuid; current_clan text;
begin
 if u is null then raise exception 'Entre na sua conta.';end if;
 if p_request is null or p_request !~ '^[A-Za-z0-9_-]{12,80}$' then raise exception 'Pedido inválido.';end if;
 -- Single global clan mutation lock keeps name/capacity/membership checks atomic.
 perform pg_advisory_xact_lock(916500);
 select * into prior from public.aira_clan_ops916 where user_id=u and request_id=p_request;
 if found then
  if prior.action<>p_action then raise exception 'Pedido incompatível.';end if;
  return public.aira_clan_get916()||jsonb_build_object('requestId',p_request,'charged',prior.charged);
 end if;
 select data into p from public.aira_saves where user_id=u and slot='profile' for update;
 pid:=p->>'accountId';
 if pid is null or pid !~ '^AIRA-[A-Z0-9]{5}\.[A-Z0-9]{5}$' then raise exception 'Perfil inválido.';end if;
 select * into m from public.aira_clan_members916 where user_id=u;
 current_clan:=m.clan_id;
 if p_action='create' then
  if current_clan is not null or coalesce(p->>'clan','')<>'' then raise exception 'Saia do seu clã primeiro.';end if;
  n:=regexp_replace(btrim(normalize(coalesce(p_name,''),NFKC)), '[[:space:]]+', ' ', 'g'); nk:=public.aira_clan_key916(n);
  if char_length(n) not between 1 and 16 or n !~ '[[:alnum:]]' or n !~ '^[[:alnum:] _-]+$' then raise exception 'Nome inválido.';end if;
  if exists(select 1 from public.aira_clans916 where active and name_key=nk)
   or exists(select 1 from public.aira_saves where slot='profile' and public.aira_clan_key916(data->>'clan')=nk)
   then raise exception 'Já existe um clã com esse nome.';end if;
  if coalesce(p->>'gems','') !~ '^[0-9]{1,12}$' or (p->>'gems')::bigint<500 then raise exception 'Você precisa de 500 Vandais.';end if;
  if p_id is null or p_id !~ '^AIRA-C-[A-Z0-9]{7}$' then raise exception 'ID inválido.';end if;
  cid:=p_id;
  insert into public.aira_clans916(id,name,name_key,owner_id,leader_pid,crest) values(cid,n,nk,u,pid,greatest(0,least(5,coalesce(p_crest,0))));
  insert into public.aira_clan_members916(user_id,clan_id,pid) values(u,cid,pid);
  fee:=500;perform public.aira_clan_write916(u,cid,fee);
 elsif p_action='join' then
  if current_clan is not null or coalesce(p->>'clan','')<>'' then raise exception 'Saia do seu clã primeiro.';end if;
  select * into c from public.aira_clans916 where id=p_id and active for update;
  if not found then raise exception 'Clã indisponível.';end if;
  if (select count(*) from public.aira_clan_members916 where clan_id=c.id)>=50 then raise exception 'Clã lotado.';end if;
  insert into public.aira_clan_members916(user_id,clan_id,pid) values(u,c.id,pid);
  perform public.aira_clan_write916(u,c.id,0);
 elsif p_action='leave' then
  if current_clan is null then
   -- Old orphaned membership not registered: allow leaving without financial change.
   if p->>'clanId'=p_id and coalesce(p->>'clan','')<>'' then perform public.aira_clan_write916(u,null,0);
   else raise exception 'Você não está nesse clã.';end if;
  else
   if current_clan<>p_id then raise exception 'Clã incorreto.';end if;
   select * into c from public.aira_clans916 where id=current_clan and active for update;
   if c.owner_id=u then
    for target in select user_id from public.aira_clan_members916 where clan_id=c.id loop
     perform public.aira_clan_write916(target,null,0);
    end loop;
    delete from public.aira_clan_members916 where clan_id=c.id;update public.aira_clans916 set active=false where id=c.id;
   else delete from public.aira_clan_members916 where user_id=u;perform public.aira_clan_write916(u,null,0);
   end if;
  end if;
 elsif p_action='kick' or p_action in ('crest','description','captain','notice') then
  if current_clan is null or current_clan<>p_id then raise exception 'Clã incorreto.';end if;
  select * into c from public.aira_clans916 where id=current_clan and active for update;
  if c.owner_id<>u and not (p_action='notice' and m.captain) then raise exception 'Permissão insuficiente.';end if;
  if p_action in ('kick','captain') then
   select cm.user_id into target from public.aira_clan_members916 cm where cm.clan_id=c.id and cm.pid=p_player and cm.user_id<>c.owner_id;
   if target is null then raise exception 'Membro inválido.';end if;
   if p_action='kick' then delete from public.aira_clan_members916 where user_id=target;perform public.aira_clan_write916(target,null,0);
   else update public.aira_clan_members916 set captain=not captain where user_id=target;end if;
  elsif p_action='crest' then update public.aira_clans916 set crest=greatest(0,least(5,coalesce(p_crest,0))) where id=c.id;
  elsif p_action='description' then update public.aira_clans916 set description=left(coalesce(p_value,''),300) where id=c.id;
  elsif p_action='notice' then update public.aira_clans916 set notice=left(coalesce(p_value,''),120) where id=c.id;
  end if;
 else raise exception 'Ação inválida.';end if;
 insert into public.aira_clan_ops916(user_id,request_id,action,charged) values(u,p_request,p_action,fee);
 result:=public.aira_clan_get916();
 return result||jsonb_build_object('requestId',p_request,'charged',fee);
end$$;

-- Do not let a stale client restore a previous membership or overwrite the creation fee.
create or replace function public.aira_clan_guard916() returns trigger
language plpgsql security definer set search_path=pg_catalog,public as $$
declare cid text; oldrev bigint; newrev bigint; existing jsonb;
begin
 if new.slot<>'profile' or current_setting('aira.clan916_mutation',true)='1' then return new;end if;
 if tg_op='UPDATE' then existing:=old.data;
 else select data into existing from public.aira_saves where user_id=new.user_id and slot='profile';end if;
 if existing is not null then
  oldrev:=case when coalesce(existing->>'_airaClan916Rev','') ~ '^[0-9]{1,12}$' then (existing->>'_airaClan916Rev')::bigint else 0 end;
  newrev:=case when coalesce(new.data->>'_airaClan916Rev','') ~ '^[0-9]{1,12}$' then (new.data->>'_airaClan916Rev')::bigint else 0 end;
  if newrev<>oldrev then raise exception 'AIRA_CLAN916_STALE';end if;
 end if;
 select clan_id into cid from public.aira_clan_members916 where user_id=new.user_id;
 if cid is not null then
  if new.data->>'clanId' is distinct from cid then raise exception 'AIRA_CLAN916_STALE';end if;
 elsif coalesce(new.data->>'clanId','')<>'' then
  if existing is null or new.data->>'clanId' is distinct from existing->>'clanId'
    or exists(select 1 from public.aira_clans916 where id=new.data->>'clanId')
  then raise exception 'AIRA_CLAN916_STALE';end if;
 end if;
 return new;
end$$;
drop trigger if exists aira_clan_guard916 on public.aira_saves;
create trigger aira_clan_guard916 before insert or update on public.aira_saves for each row execute function public.aira_clan_guard916();

revoke all on function public.aira_clan_snapshot916(text),public.aira_clan_write916(uuid,text,integer),public.aira_clan_guard916(),public.aira_clan_key916(text) from public,anon,authenticated;
revoke all on function public.aira_clan_get916(),public.aira_clan_search916(text),public.aira_clan_mutate916(text,text,text,text,integer,text,text) from public,anon;
grant execute on function public.aira_clan_get916(),public.aira_clan_search916(text),public.aira_clan_mutate916(text,text,text,text,integer,text,text) to authenticated;
commit;
