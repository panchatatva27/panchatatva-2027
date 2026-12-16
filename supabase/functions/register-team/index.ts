import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  try {
    const body = await req.json();
    const {
      team_name,
      lead_name,
      lead_email,
      lead_phone,
      institution,
      department,
      preferred_domain,
      problem_area,
      accepted_rules,
      members
    } = body ?? {};

    if (
      !team_name?.trim() ||
      !lead_name?.trim() ||
      !lead_email?.trim() ||
      !lead_phone?.trim() ||
      !institution?.trim() ||
      !department?.trim() ||
      !preferred_domain?.trim() ||
      !problem_area?.trim() ||
      accepted_rules !== true
    ) {
      return json({ error: "All required team details and rules acceptance must be provided" }, 400);
    }

    const extraMembers = Array.isArray(members)
      ? members.filter((m) => m && m.full_name?.trim())
      : [];

    if (extraMembers.length < 2 || extraMembers.length > 3) {
      return json({ error: "Teams must include 3 to 4 total members (Team Lead + 2 or 3 members)" }, 400);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    // Fee mode: if REGISTRATION_FEE_PAISE secret is set (>0), set pending_payment; otherwise confirm directly
    const feePaise = Number(Deno.env.get("REGISTRATION_FEE_PAISE") || "0");
    const initialStatus = feePaise > 0 ? "pending_payment" : "confirmed";

    const { data: team, error: teamErr } = await supabase
      .from("teams")
      .insert({
        team_name: team_name.trim(),
        lead_name: lead_name.trim(),
        lead_email: lead_email.trim().toLowerCase(),
        lead_phone: lead_phone.trim(),
        institution: institution.trim(),
        department: department.trim(),
        preferred_domain: preferred_domain.trim(),
        problem_area: problem_area.trim(),
        accepted_rules: true,
        status: initialStatus
      })
      .select("id, registration_code, status, tatva_balance")
      .single();

    if (teamErr) {
      if (teamErr.code === "23505") {
        return json({ error: "A team with this team name or Team Lead email is already registered" }, 409);
      }
      return json({ error: teamErr.message || "Unable to register team" }, 400);
    }

    const memberRows = [
      {
        team_id: team.id,
        member_order: 1,
        role: "lead",
        full_name: lead_name.trim(),
        email: lead_email.trim().toLowerCase(),
        department: department.trim()
      },
      ...extraMembers.map((m, idx) => ({
        team_id: team.id,
        member_order: idx + 2,
        role: "member",
        full_name: String(m.full_name).trim(),
        email: String(m.email || "").trim(),
        department: String(m.department || department).trim()
      }))
    ];

    const { error: memErr } = await supabase.from("team_members").insert(memberRows);
    if (memErr) {
      await supabase.from("teams").delete().eq("id", team.id);
      return json({ error: memErr.message || "Unable to save team members" }, 400);
    }

    if (initialStatus === "confirmed") {
      await supabase.from("tatva_ledger").insert({
        team_id: team.id,
        delta: 1000,
        reason: "Initial Allocation",
        round_name: "Prithvi"
      });
    }

    return json({
      team_id: team.id,
      registration_code: team.registration_code,
      status: team.status,
      tatva_balance: team.tatva_balance,
      requires_payment: feePaise > 0,
      amount_paise: feePaise
    }, 201);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "Unexpected error" }, 500);
  }
});
