begin;
create table public.contact_messages(id uuid primary key default gen_random_uuid(),full_name text not null,email_or_phone text not null,company text,message text not null,is_read boolean not null default false,created_at timestamptz default now());
create table public.jobs(id uuid primary key default gen_random_uuid(),slug text unique not null,title text not null,company text,country text not null,category text not null,salary text,description text not null,requirements text,is_active boolean not null default true,created_at timestamptz default now());
create table public.job_applications(id uuid primary key default gen_random_uuid(),job_id uuid references public.jobs on delete set null,full_name text not null,phone text not null,email text not null,cv_path text not null,message text,is_read boolean not null default false,created_at timestamptz default now());
create table public.blog_posts(id uuid primary key default gen_random_uuid(),slug text unique not null,title text not null,excerpt text,content text not null,cover_image text,is_published boolean not null default true,created_at timestamptz default now());
alter table public.jobs enable row level security;
alter table public.blog_posts enable row level security;
alter table public.contact_messages enable row level security;
alter table public.job_applications enable row level security;
revoke all on public.jobs,public.blog_posts,public.contact_messages,public.job_applications from public,anon,authenticated;
grant all on public.jobs,public.blog_posts,public.contact_messages,public.job_applications to service_role;
grant select on public.jobs,public.blog_posts to anon,authenticated;
grant insert(full_name,email_or_phone,company,message) on public.contact_messages to anon;
grant insert(job_id,full_name,phone,email,cv_path,message) on public.job_applications to anon;
create policy live on public.jobs for select using(is_active);
create policy published on public.blog_posts for select using(is_published);
create policy inquiry on public.contact_messages for insert to anon with check(not is_read);
create policy application on public.job_applications for insert to anon with check(not is_read and exists(select 1 from public.jobs where id=job_id and is_active));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('cvs','cvs',false,5242880,array['application/pdf','application/msword']) on conflict(id) do update set public=false;
insert into public.jobs(slug,title,country,category,description,is_active) select 'sample-'||lower(role),'Sample '||role,'Canada',sector,'Example vacancy for testing only.',false from (values ('Welder','Industrial'),('Cook','Hospitality'),('Nurse','Healthcare'),('Mason','Construction')) v(role,sector);
insert into public.blog_posts(slug,title,excerpt,content,is_published) select 'sample-'||n,'Sample article '||n,'Preview article','## Sample heading

Example **Markdown** for preview.',false from generate_series(1,3) n;
commit;
