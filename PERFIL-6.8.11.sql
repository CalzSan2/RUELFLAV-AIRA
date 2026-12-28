-- 6.8.11 | Perfil público para o ranking e a lista de amigos offline
-- Execute uma vez no editor SQL do Supabase do jogo. Não altera os saves.
begin;
create or replace function public.aira_profile610(player_id text)
returns jsonb language sql stable security definer set search_path = '' as $$
 with target as (
  select data::jsonb as p from public.aira_saves
   where slot='profile' and auth.uid() is not null
     and player_id ~ '^AIRA-[A-Z0-9]{5}[.][A-Z0-9]{5}$'
     and data::jsonb->>'accountId'=player_id limit 1
 ), items as (
  select distinct item from target cross join lateral jsonb_array_elements_text(
    case when jsonb_typeof(p->'items')='array' then p->'items' else '[]'::jsonb end
  ) as i(item)
 ), wallet as (
  select key,case when value ~ '^[0-9]{1,15}$' then value::bigint else 0 end as n
  from target cross join lateral jsonb_each_text(jsonb_build_object(
   'hero',p->>'hero','trophies',p->>'trophies','wins',p#>>'{all,wins}','played',p#>>'{all,games}',
   'coins',p->>'coins','gems',p->>'gems','xp',p->>'xp','spent',p->>'spentXP',
   'passXP',p->>'passXP','chests',p->>'ruinChests'
  ))
 ), nums as (select jsonb_object_agg(key,n) as fields from wallet)
 select (fields - 'spent') || jsonb_build_object(
  'pid',player_id,'nickname',left(p->>'name',22),'clan',left(p->>'clan',25),
  'xp',greatest(0,(fields->>'xp')::bigint-(fields->>'spent')::bigint),
  'xunks',(select count(*) from items where item ~ '^hero:(0|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31|32|33|34|36|37|38)$'),
  'gear',(select count(*) from items where item ~ '^gear:(0|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31|32|33|34|36|37|38)$'),
  'ganges',(select count(*) from items where item ~ '^gange:(0|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31|32|33|34|36|37|38)$'),
  'skins',(select count(*) from items where item in ('aurora:38','skin:0','exclusive:0','sail:0','mecha:0','witch:0','royal:0','secret:0','skin:1','exclusive:1','sail:1','mecha:1','witch:1','royal:1','secret:1','skin:2','limited:2','sail:2','mecha:2','witch:2','royal:2','secret:2','skin:3','limited:3','sail:3','mecha:3','witch:3','royal:3','secret:3','skin:4','sail:4','mecha:4','witch:4','royal:4','secret:4','skin:5','exclusive:5','sail:5','mecha:5','witch:5','royal:5','secret:5','skin:6','sail:6','mecha:6','witch:6','royal:6','secret:6','skin:7','sail:7','mecha:7','witch:7','royal:7','secret:7','skin:8','sail:8','mecha:8','witch:8','royal:8','secret:8','skin:9','sail:9','mecha:9','witch:9','royal:9','secret:9','skin:10','sail:10','mecha:10','witch:10','royal:10','secret:10','skin:11','sail:11','mecha:11','witch:11','royal:11','secret:11','eclipse:11','skin:12','sail:12','mecha:12','witch:12','royal:12','secret:12','skin:13','sail:13','mecha:13','witch:13','royal:13','secret:13','skin:14','sail:14','mecha:14','witch:14','royal:14','secret:14','skin:15','sail:15','mecha:15','witch:15','royal:15','secret:15','skin:16','sail:16','mecha:16','witch:16','royal:16','secret:16','skin:17','sail:17','mecha:17','witch:17','royal:17','secret:17','skin:18','sail:18','mecha:18','witch:18','royal:18','secret:18','foster1:19','foster2:19','foster3:19','foster4:19','foster5:19','foster6:19','numeral1:20','numeral2:20','numeral3:20','numeral4:20','numeral1:21','numeral2:21','numeral3:21','numeral4:21','collapse1:22','collapse2:22','collapse3:22','collapse4:22','dc1:23','dc2:23','dc3:23','dc4:23','dc5:23','secret:23','cd1:24','cd2:24','cd3:24','cd4:24','secret:24','val1:25','val2:25','val3:25','val4:25','secret:25','gente1:26','gente2:26','gente3:26','gente4:26','secret:26','sinal1:27','sinal2:27','sinal3:27','sinal4:27','sinal5:27','sinal1:28','sinal2:28','sinal3:28','pulso1:29','pulso2:29','pulso3:29','pulso1:30','pulso2:30','pulso3:30','pulso1:31','pulso2:31','pulso3:31','pulso1:32','pulso2:32','pulso3:32','pulso1:33','pulso2:33','pulso3:33','pulso4:33','pulso5:33','shv1:34','shv2:34','shv3:34','shv4:34','shv5:34','felix1:36','felix2:36','felix3:36','felix4:36','collector1:37','collector2:37','collector3:37'))
 ) from target cross join nums;
$$;
revoke all on function public.aira_profile610(text) from public,anon;
grant execute on function public.aira_profile610(text) to authenticated;
notify pgrst,'reload schema';
commit;
