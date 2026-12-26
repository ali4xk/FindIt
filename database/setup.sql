-- Run once on a fresh FindIt Supabase project.
begin;
create schema findit_private;
grant usage on schema findit_private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null check (length(trim(full_name)) between 1 and 80)
);
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  title text not null check (length(trim(title)) between 1 and 100),
  description text not null check (length(trim(description)) between 1 and 1500),
  type text not null check (type in ('lost','found')),
  category text not null check (category in ('Electronics','Accessories','Books','Documents','Clothing','Other')),
  location text not null check (length(trim(location)) between 1 and 100),
  date date not null check (date <= (now() at time zone 'Asia/Karachi')::date),
  photo text check (photo like user_id::text || '/%'),
  question text,
  status text not null default 'open' check (status in ('open','closed','returned')),
  created_at timestamptz not null default now(),
  check ((type='lost' and question is null and status <> 'returned') or
         (type='found' and question is not null and length(trim(question)) between 1 and 300))
);
create table public.claims (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts on delete cascade,
  claimant_id uuid not null default auth.uid() references public.profiles on delete cascade,
  answer text not null check(length(trim(answer)) between 1 and 1000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  handover text,
  created_at timestamptz not null default now(),
  unique(post_id,claimant_id),
  check ((status='approved' and handover is not null and length(trim(handover)) between 1 and 500)
      or (status<>'approved' and handover is null))
);
create unique index single_approval on public.claims(post_id) where status='approved';
create index posts_owner on public.posts(user_id);
create index posts_recent on public.posts(created_at desc);
create index claims_by_user on public.claims(claimant_id);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.claims enable row level security;
revoke all on public.profiles, public.posts, public.claims from public, anon, authenticated;
grant select on public.profiles, public.claims to authenticated;
grant select(id,user_id,title,description,type,category,location,date,photo,status,created_at),
      insert(title,description,type,category,location,date,photo,question),
      update(title,description,type,category,location,date,photo,question,status)
      on public.posts to authenticated;
grant insert(post_id,answer), update(status,handover) on public.claims to authenticated;

create policy campus_names on public.profiles for select to authenticated using (true);
create policy campus_posts on public.posts for select to authenticated using (true);
create policy add_own on public.posts for insert to authenticated with check(user_id=(select auth.uid()));
create policy edit_own on public.posts for update to authenticated
 using(user_id=(select auth.uid()) and status='open') with check(user_id=(select auth.uid()));
create policy participants on public.claims for select to authenticated
 using(claimant_id=(select auth.uid()) or exists(select 1 from public.posts p where p.id=post_id and p.user_id=(select auth.uid())));
create policy submit_claim on public.claims for insert to authenticated
 with check(claimant_id=(select auth.uid()) and status='pending');
create policy review_claim on public.claims for update to authenticated
 using(status='pending' and exists(select 1 from public.posts p where p.id=post_id and p.user_id=(select auth.uid()) and p.status='open'))
 with check(status in ('approved','rejected') and exists(select 1 from public.posts p where p.id=post_id and p.user_id=(select auth.uid())));

create function findit_private.new_profile() returns trigger language plpgsql security definer set search_path='' as $$
begin
  insert into public.profiles values(new.id, coalesce(nullif(left(trim(new.raw_user_meta_data->>'full_name'),80),''),'Campus member'));
  return new;
end $$;
create trigger profile_signup after insert on auth.users for each row execute function findit_private.new_profile();

-- Question is omitted from feed queries. Only the owner or a potential claimant can request it.
create function findit_private.question_for(item uuid) returns text language sql stable security definer set search_path='' as $$
  select question from public.posts p where p.id=item and auth.uid() is not null and
  (p.user_id=auth.uid() or (p.type='found' and p.status='open' and
   not exists(select 1 from public.claims c where c.post_id=item and (c.status='approved' or c.claimant_id=auth.uid()))))
$$;
create function public.question_for(item uuid) returns text language sql stable security invoker set search_path='' as $$
  select findit_private.question_for(item)
$$;

-- Serialize claims and post changes by locking the corresponding post.
create function findit_private.check_claim() returns trigger language plpgsql security definer set search_path='' as $$
declare p public.posts;
begin
  select * into p from public.posts where id=new.post_id for update;
  if not found or auth.uid() is null or p.type <> 'found' or p.status <> 'open' then
    raise exception 'This item is no longer available.';
  end if;
  if tg_op='INSERT' then
    if p.user_id=auth.uid() or new.claimant_id<>auth.uid() or exists(
       select 1 from public.claims where post_id=p.id and status='approved') then
      raise exception 'This item cannot be claimed.';
    end if;
  elsif p.user_id<>auth.uid() or old.status<>'pending' then
    raise exception 'Only the finder may review pending claims.';
  end if;
  return new;
end $$;
create trigger validate_claim before insert or update on public.claims for each row execute function findit_private.check_claim();

create function findit_private.after_approval() returns trigger language plpgsql set search_path='' as $$
begin
  update public.claims set status='rejected' where post_id=new.post_id and status='pending';
  return new;
end $$;
create trigger finish_review after update on public.claims for each row when (new.status='approved') execute function findit_private.after_approval();

create function findit_private.check_post() returns trigger language plpgsql set search_path='' as $$
begin
  if (new.type<>old.type or new.question is distinct from old.question) and
      exists(select 1 from public.claims where post_id=old.id) then
    raise exception 'Keep the original type and question once claims exist.';
  end if;
  if new.status<>'open' then
    update public.claims set status='rejected' where post_id=old.id and status='pending';
  end if;
  return new;
end $$;
create trigger validate_post before update on public.posts for each row execute function findit_private.check_post();
revoke execute on all functions in schema findit_private from public,anon,authenticated;
revoke execute on function public.question_for(uuid) from public,anon;
grant execute on function public.question_for(uuid),findit_private.question_for(uuid) to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('items','items',false,5242880,array['image/jpeg','image/png','image/webp']);
create policy upload_own on storage.objects for insert to authenticated
 with check(bucket_id='items' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy see_items on storage.objects for select to authenticated
 using(bucket_id='items' and ((storage.foldername(name))[1]=(select auth.uid())::text or
 exists(select 1 from public.posts p where p.photo=objects.name)));
create policy remove_own on storage.objects for delete to authenticated
 using(bucket_id='items' and (storage.foldername(name))[1]=(select auth.uid())::text);
commit;
