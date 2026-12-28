-- AIRA: desativação do Owner online anterior, sem remover contas ou progresso.
-- Use SOMENTE no projeto Supabase do AIRA, após conferir/backup do banco.
-- Não é necessário executar se a migração anterior nunca foi instalada.
-- Se foi instalada mas nenhum hash foi configurado, o Owner online já estava inativo;
-- este script também revoga preventivamente suas RPCs administrativas.
begin;
do $$
declare signature text;
begin
 foreach signature in array ARRAY[
  'public.aira_owner_ready_v1()',
  'public.aira_owner_login_v1(text)',
  'public.aira_owner_logout_v1(text)',
  'public.aira_owner_lookup_v1(text,text)',
  'public.aira_owner_edit_v1(text,text,text,text,bigint,integer,uuid)'
 ] loop
  if pg_catalog.to_regprocedure(signature) is not null then
   execute 'REVOKE EXECUTE ON FUNCTION '||signature||' FROM PUBLIC, anon, authenticated';
  end if;
 end loop;
 -- Só tokens administrativos anteriores; não toca em contas ou sessões AIRA normais.
 if pg_catalog.to_regclass('aira_owner_private.sessions') is not null then
  execute 'DELETE FROM aira_owner_private.sessions';
 end if;
end $$;
-- Mantém aira_owner_sync_v1, trigger, RLS, índice, auditoria e saves intactos.
notify pgrst,'reload schema';
commit;
