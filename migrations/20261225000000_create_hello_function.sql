-- 初期サンプルは副作用のない関数だけを公開する。
create function public.hello() returns text
  language sql stable
  set search_path = ''
  as $$ select 'Hello World'::text $$;

grant execute on function public.hello() to anon;
