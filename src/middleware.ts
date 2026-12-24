import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isSupabaseConfigured } from "@/lib/supabase/env";

/**
 * Protects /admin routes on the server when Supabase Auth is configured.
 * In zero-config local preview mode (no Supabase env vars), requests pass through
 * so learners and reviewers can still explore the app with localStorage state.
 */
export async function middleware(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    // In production, /admin/* must fail closed unless an explicit demo mode is opted into.
    // This prevents a public deployment without Supabase env vars from leaving admin routes open.
    if (process.env.NODE_ENV === "production" && process.env.CODEVERSE_ADMIN_DEMO_MODE !== "true") {
      return new NextResponse("Admin area disabled: Supabase not configured.", { status: 403 });
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  const redirectWithCookies = (target: URL) => {
    const redirectRes = NextResponse.redirect(target);
    response.cookies.getAll().forEach((c) => {
      redirectRes.cookies.set(c);
    });
    return redirectRes;
  };

  if (pathname.startsWith("/admin")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return redirectWithCookies(loginUrl);
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.role !== "admin") {
      return redirectWithCookies(new URL("/dashboard", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};

/** Middleware uses the Supabase server client with cookie handling; Node.js runtime is most reliable. */
export const runtime = "nodejs";
