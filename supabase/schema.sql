-- Math Path: Supabase の SQL Editor で一度だけ実行してください。
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (char_length(username) between 2 and 20),
  total_answers integer not null default 0 check (total_answers >= 0),
  correct_answers integer not null default 0 check (correct_answers >= 0 and correct_answers <= total_answers),
  study_seconds bigint not null default 0 check (study_seconds >= 0),
  last_study_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.study_status (
  id uuid primary key references auth.users(id) on delete cascade,
  current_scope text not null default '未選択',
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select (id, username, total_answers, correct_answers, study_seconds) on public.profiles to anon, authenticated;
alter table public.study_status enable row level security;
revoke all on public.study_status from anon, authenticated;
grant select (id, current_scope) on public.study_status to authenticated;
drop policy if exists "Users can read their own study status" on public.study_status;
create policy "Users can read their own study status" on public.study_status for select using (auth.uid() = id);
drop policy if exists "Public profiles are readable" on public.profiles;
create policy "Public profiles are readable" on public.profiles for select using (true);
create or replace function public.create_math_path_profile()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, username, last_study_at)
  values (new.id, coalesce(nullif(trim(new.raw_user_meta_data ->> 'username'), ''), '学習者' || substr(new.id::text, 1, 8)), now());
  insert into public.study_status (id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_math_path_user_created on auth.users;
create trigger on_math_path_user_created after insert on auth.users
for each row execute procedure public.create_math_path_profile();

create or replace function public.record_math_path_attempt(p_is_correct boolean, p_current_scope text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'ログインしてください'; end if;
  update public.profiles
    set total_answers = total_answers + 1,
        correct_answers = correct_answers + case when p_is_correct then 1 else 0 end,
        updated_at = now()
    where id = auth.uid();
  update public.study_status
    set current_scope = left(coalesce(p_current_scope, '未選択'), 80), updated_at = now()
    where id = auth.uid();
end;
$$;

create or replace function public.add_math_path_study_time(p_seconds integer)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'ログインしてください'; end if;
  if p_seconds < 1 or p_seconds > 60 then raise exception '時間の値が範囲外です'; end if;
  update public.profiles
    set study_seconds = study_seconds + least(p_seconds, greatest(0, least(60, floor(extract(epoch from (clock_timestamp() - last_study_at)))::integer))),
        last_study_at = clock_timestamp(), updated_at = now()
    where id = auth.uid();
end;
$$;

create or replace function public.set_math_path_scope(p_current_scope text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'ログインしてください'; end if;
  update public.study_status
    set current_scope = left(coalesce(p_current_scope, '未選択'), 80), updated_at = now()
    where id = auth.uid();
end;
$$;

revoke all on function public.record_math_path_attempt(boolean, text) from public;
revoke all on function public.add_math_path_study_time(integer) from public;
revoke all on function public.set_math_path_scope(text) from public;
grant execute on function public.record_math_path_attempt(boolean, text) to authenticated;
grant execute on function public.add_math_path_study_time(integer) to authenticated;
grant execute on function public.set_math_path_scope(text) to authenticated;
