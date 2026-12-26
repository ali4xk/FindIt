begin;
insert into auth.users(id,raw_user_meta_data) select ('00000000-0000-4000-8000-00000000000'||i)::uuid,'{"full_name":"Test"}'::jsonb from generate_series(1,3) i;
set local role authenticated;
set local request.jwt.claim.sub='00000000-0000-4000-8000-000000000001';
insert into public.posts(title,type,date,description,category,location,question) values('Demo','found',current_date,'Demo','Books','Library','Name?');
select set_config('test.post',(select id::text from public.posts where title='Demo' and user_id=auth.uid()),true);
do $$begin
  begin
    insert into public.claims(post_id,answer) values(current_setting('test.post')::uuid,'mine');
    raise exception 'Self claim allowed';
  exception when raise_exception then
    if sqlerrm <> 'This item cannot be claimed.' then raise; end if;
  end;
  if has_column_privilege('authenticated','public.posts','question','select') then raise exception 'Question exposed'; end if;
end$$;
update public.posts set title='Test item', question='Name?' where id=current_setting('test.post')::uuid returning id;
set local request.jwt.claim.sub='00000000-0000-4000-8000-000000000002';
insert into public.claims(post_id,answer) values(current_setting('test.post')::uuid,'A');
do $$begin
  begin
    insert into public.claims(post_id,answer) values(current_setting('test.post')::uuid,'again');
    raise exception 'Duplicate accepted';
  exception when unique_violation then null;
  end;
  update public.claims set status='rejected' where post_id=current_setting('test.post')::uuid;
  if found then raise exception 'Claimant reviewed own claim'; end if;
end$$;
set local request.jwt.claim.sub='00000000-0000-4000-8000-000000000003';
do $$begin
if exists(select 1 from public.claims where post_id=current_setting('test.post')::uuid) then raise exception 'answer leak';end if;
if public.question_for(current_setting('test.post')::uuid) is distinct from 'Name?' then raise exception 'missing question'; end if;
update public.posts set title='Wrong' where id=current_setting('test.post')::uuid;
if found then raise exception 'wrong owner'; end if;
end$$;
insert into public.claims(post_id,answer) values(current_setting('test.post')::uuid,'B');
set local request.jwt.claim.sub='00000000-0000-4000-8000-000000000001';
update public.claims set status='approved',handover='Library' where answer='A' and post_id=current_setting('test.post')::uuid;
update public.posts set status='returned' where id=current_setting('test.post')::uuid;
select p.status,c.status as decision,c.handover from public.posts p join public.claims c on p.id=c.post_id where p.id=current_setting('test.post')::uuid;
rollback;
