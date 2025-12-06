import type { AstroCookies } from "astro";
import { supabase } from "../lib/supabase";
import type { Session } from "@supabase/supabase-js";

export type SessionResult = { redirect: Response } | { session: Session };

export async function getSessionOrRedirect(
  {
    cookies,
    redirect,
  }: { cookies: AstroCookies; redirect: (url: string) => Response },
  redirectTo = "/signin"
): Promise<SessionResult> {
  const accessToken = cookies.get("sb-access-token");
  const refreshToken = cookies.get("sb-refresh-token");

  if (!accessToken || !refreshToken) {
    return { redirect: redirect(redirectTo) };
  }

  try {
    const result = await supabase.auth.setSession({
      refresh_token: refreshToken.value,
      access_token: accessToken.value,
    });

    if (result.error || !result.data.session) {
      cookies.delete("sb-access-token", { path: "/" });
      cookies.delete("sb-refresh-token", { path: "/" });
      return { redirect: redirect(redirectTo) };
    }

    return { session: result.data.session };
  } catch {
    cookies.delete("sb-access-token", { path: "/" });
    cookies.delete("sb-refresh-token", { path: "/" });
    return { redirect: redirect(redirectTo) };
  }
}

export default getSessionOrRedirect;
