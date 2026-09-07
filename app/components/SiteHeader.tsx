import { createClient } from "@/lib/supabaseServer";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import SiteNavigation from "./SiteNavigation";

export default async function SiteHeader() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let role: string | null = null;
  if (user) {
    const { data: member } = await supabaseAdmin
      .from("members")
      .select("portal_role, portal_status")
      .eq("auth_user_id", user.id)
      .maybeSingle();
    if (member?.portal_status !== "disabled") role = member?.portal_role ?? null;
  }
  return <SiteNavigation account={{ loggedIn: Boolean(user), role }} />;
}
