-- ============================================================================
-- PANCHATATVA 2027 — Supabase PostgreSQL Schema
-- EDC • HITAM • Hyderabad, India
-- ============================================================================

create extension if not exists pgcrypto;
create schema if not exists private;

-- ----------------------------------------------------------------------------
-- 1. Sequence & Hardened Trigger Functions (immutable search_path)
-- ----------------------------------------------------------------------------
create sequence if not exists public.pt27_registration_seq start 1001;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.assign_registration_code()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'confirmed' and new.registration_code is null then
    new.registration_code = 'PT27-' || lpad(nextval('public.pt27_registration_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. Teams (Core Registration Record)
-- ----------------------------------------------------------------------------
create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  registration_code text unique,
  team_name text not null,
  lead_name text not null,
  lead_email text not null,
  lead_phone text not null,
  institution text not null,
  department text not null,
  preferred_domain text not null check (
    preferred_domain in (
      'AgriTech & Rural Supply Chains',
      'FinTech & Digital Public Infrastructure',
      'HealthTech & Assistive Solutions',
      'Smart Campus, Clean Energy & Sustainability',
      'Applied AI, Cybersecurity & Enterprise Automation'
    )
  ),
  problem_area text not null,
  accepted_rules boolean not null default false check (accepted_rules = true),
  status text not null default 'pending_payment' check (
    status in ('pending_payment', 'confirmed', 'waitlisted', 'cancelled', 'disqualified')
  ),
  tatva_balance integer not null default 1000 check (tatva_balance >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists teams_lead_email_unique_idx
  on public.teams (lower(lead_email));

create unique index if not exists teams_team_name_unique_idx
  on public.teams (lower(team_name));

drop trigger if exists trg_teams_updated_at on public.teams;
create trigger trg_teams_updated_at
  before update on public.teams
  for each row execute function public.set_updated_at();

drop trigger if exists trg_teams_reg_code on public.teams;
create trigger trg_teams_reg_code
  before insert or update of status on public.teams
  for each row execute function public.assign_registration_code();

-- ----------------------------------------------------------------------------
-- 3. Team Members (3–4 members total: 1 Team Lead + 2–3 Members)
-- ----------------------------------------------------------------------------
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  member_order smallint not null check (member_order between 1 and 4),
  role text not null check (role in ('lead', 'member')),
  full_name text not null,
  email text not null,
  department text not null,
  created_at timestamptz not null default now(),
  unique (team_id, member_order)
);

create index if not exists team_members_team_id_idx
  on public.team_members (team_id);

-- ----------------------------------------------------------------------------
-- 4. Razorpay Payment Orders (Server-verified only)
-- ----------------------------------------------------------------------------
create table if not exists public.payment_orders (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  provider text not null default 'razorpay',
  razorpay_order_id text not null unique,
  razorpay_payment_id text unique,
  razorpay_signature text,
  amount_paise integer not null check (amount_paise > 0),
  currency text not null default 'INR',
  status text not null default 'created' check (
    status in ('created', 'attempted', 'paid', 'failed', 'refunded')
  ),
  raw_webhook_payload jsonb,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists payment_orders_team_id_idx
  on public.payment_orders (team_id);

-- ----------------------------------------------------------------------------
-- 5. Tatva Wallet Virtual Ledger (Non-monetary in-event economy)
-- ----------------------------------------------------------------------------
create table if not exists public.tatva_ledger (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  delta integer not null,
  reason text not null,
  round_name text not null check (
    round_name in ('Prithvi', 'Jal', 'Agni', 'Vayu', 'Akash')
  ),
  created_at timestamptz not null default now()
);

create index if not exists tatva_ledger_team_id_idx
  on public.tatva_ledger (team_id, created_at desc);

-- Private atomic balance helper (service_role only)
create or replace function private.apply_tatva_transaction(
  p_team_id uuid,
  p_delta integer,
  p_reason text,
  p_round_name text
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_new_balance integer;
begin
  select tatva_balance + p_delta
    into v_new_balance
    from public.teams
   where id = p_team_id
   for update;

  if not found then
    raise exception 'Team not found';
  end if;

  if v_new_balance < 0 then
    raise exception 'Insufficient Tatva Credits';
  end if;

  update public.teams
     set tatva_balance = v_new_balance
   where id = p_team_id;

  insert into public.tatva_ledger (team_id, delta, reason, round_name)
  values (p_team_id, p_delta, p_reason, p_round_name);

  return v_new_balance;
end;
$$;

revoke all on function private.apply_tatva_transaction(uuid, integer, text, text) from public, anon, authenticated;
grant execute on function private.apply_tatva_transaction(uuid, integer, text, text) to service_role;

-- ----------------------------------------------------------------------------
-- 6. Sponsor Enquiries
-- ----------------------------------------------------------------------------
create table if not exists public.sponsor_enquiries (
  id uuid primary key default gen_random_uuid(),
  organisation_name text not null,
  contact_person text not null,
  work_email text not null,
  phone text not null,
  partnership_category text not null check (
    partnership_category in (
      'Title Sponsor',
      'Powered By Sponsor',
      'Technology Partner',
      'Innovation / Track Partner',
      'Knowledge Partner',
      'Food & Hospitality Partner',
      'Startup & Incubation Partner'
    )
  ),
  support_type text,
  message text,
  status text not null default 'new' check (
    status in ('new', 'in_discussion', 'confirmed', 'declined')
  ),
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 7. Contact Messages
-- ----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  subject text not null,
  message text not null,
  status text not null default 'unread' check (
    status in ('unread', 'replied', 'archived')
  ),
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 8. Row-Level Security (RLS) & Explicit Privileges
-- ----------------------------------------------------------------------------
alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.payment_orders enable row level security;
alter table public.tatva_ledger enable row level security;
alter table public.sponsor_enquiries enable row level security;
alter table public.contact_messages enable row level security;

revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

revoke all on public.teams, public.team_members, public.payment_orders, public.tatva_ledger from anon, authenticated;
grant all on public.teams, public.team_members, public.payment_orders, public.tatva_ledger to service_role;

revoke all on public.sponsor_enquiries, public.contact_messages from anon, authenticated;
grant insert on public.sponsor_enquiries, public.contact_messages to anon, authenticated;
grant all on public.sponsor_enquiries, public.contact_messages to service_role;

drop policy if exists "Allow public insert sponsor enquiries" on public.sponsor_enquiries;
create policy "Allow public insert sponsor enquiries"
  on public.sponsor_enquiries
  for insert
  to anon, authenticated
  with check (
    status = 'new'
    and char_length(trim(organisation_name)) > 0
    and char_length(trim(work_email)) > 2
  );

drop policy if exists "Allow public insert contact messages" on public.contact_messages;
create policy "Allow public insert contact messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    status = 'unread'
    and char_length(trim(sender_name)) > 0
    and char_length(trim(sender_email)) > 2
  );

-- ----------------------------------------------------------------------------
-- 9. Event Fee Setting & Atomic Team Registration RPC
-- ----------------------------------------------------------------------------
create table if not exists private.event_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

insert into private.event_settings (key, value)
values ('registration_fee_paise', '0')
on conflict (key) do nothing;

create or replace function public.register_team(
  p_team_name text,
  p_lead_name text,
  p_lead_email text,
  p_lead_phone text,
  p_institution text,
  p_department text,
  p_preferred_domain text,
  p_problem_area text,
  p_accepted_rules boolean,
  p_members jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_fee_paise integer := 0;
  v_status text;
  v_team_id uuid;
  v_reg_code text;
  v_balance integer;
  v_member jsonb;
  v_idx smallint := 2;
  v_extra_count integer := 0;
begin
  if p_accepted_rules is not true then
    raise exception 'Event rules and fair-play protocol must be accepted';
  end if;

  if nullif(trim(p_team_name), '') is null
     or nullif(trim(p_lead_name), '') is null
     or nullif(trim(p_lead_email), '') is null
     or nullif(trim(p_lead_phone), '') is null
     or nullif(trim(p_institution), '') is null
     or nullif(trim(p_department), '') is null
     or nullif(trim(p_preferred_domain), '') is null
     or nullif(trim(p_problem_area), '') is null then
    raise exception 'All required team fields must be provided';
  end if;

  if jsonb_typeof(p_members) <> 'array' then
    raise exception 'Members payload must be an array';
  end if;

  select coalesce(nullif(value, '')::integer, 0)
    into v_fee_paise
    from private.event_settings
   where key = 'registration_fee_paise';

  v_status := case when coalesce(v_fee_paise, 0) > 0 then 'pending_payment' else 'confirmed' end;

  insert into public.teams (
    team_name, lead_name, lead_email, lead_phone,
    institution, department, preferred_domain, problem_area,
    accepted_rules, status
  )
  values (
    trim(p_team_name), trim(p_lead_name), lower(trim(p_lead_email)), trim(p_lead_phone),
    trim(p_institution), trim(p_department), trim(p_preferred_domain), trim(p_problem_area),
    true, v_status
  )
  returning id, registration_code, tatva_balance
    into v_team_id, v_reg_code, v_balance;

  insert into public.team_members (team_id, member_order, role, full_name, email, department)
  values (v_team_id, 1, 'lead', trim(p_lead_name), lower(trim(p_lead_email)), trim(p_department));

  for v_member in select value from jsonb_array_elements(p_members)
  loop
    if nullif(trim(coalesce(v_member->>'full_name', '')), '') is not null then
      v_extra_count := v_extra_count + 1;
      if v_extra_count > 3 then
        raise exception 'Teams may have at most 4 members total';
      end if;

      insert into public.team_members (team_id, member_order, role, full_name, email, department)
      values (
        v_team_id,
        v_idx,
        'member',
        trim(v_member->>'full_name'),
        lower(trim(coalesce(v_member->>'email', ''))),
        coalesce(nullif(trim(coalesce(v_member->>'department', '')), ''), trim(p_department))
      );
      v_idx := v_idx + 1;
    end if;
  end loop;

  if v_extra_count < 2 then
    raise exception 'Teams must include at least 3 members total (Team Lead plus 2 members)';
  end if;

  if v_status = 'confirmed' then
    insert into public.tatva_ledger (team_id, delta, reason, round_name)
    values (v_team_id, 1000, 'Initial Allocation', 'Prithvi');
  end if;

  return jsonb_build_object(
    'team_id', v_team_id,
    'registration_code', v_reg_code,
    'status', v_status,
    'tatva_balance', v_balance,
    'requires_payment', coalesce(v_fee_paise, 0) > 0,
    'amount_paise', coalesce(v_fee_paise, 0)
  );
end;
$$;

revoke all on function public.register_team(text, text, text, text, text, text, text, text, boolean, jsonb) from public;
grant execute on function public.register_team(text, text, text, text, text, text, text, text, boolean, jsonb) to anon, authenticated, service_role;
