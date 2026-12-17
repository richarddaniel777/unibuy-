import { NextResponse, type NextRequest } from "next/server";
import { getSafeRedirect } from "@/lib/utils/safe-redirect";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next");
  const failurePath = next?.startsWith("/reset-password")
    ? "/forgot-password?error=link_invalid"
    : "/login?confirmed=check";

  if (!code) {
    return NextResponse.redirect(
      new URL(failurePath, request.url),
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(
      new URL(failurePath, request.url),
    );
  }

  return NextResponse.redirect(
    new URL(getSafeRedirect(next), request.url),
  );
}
