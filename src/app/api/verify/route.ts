import { NextRequest, NextResponse } from "next/server";

const CODE_RE = /^CV-[0-9A-F]{8}$/i;

/**
 * GET /api/verify?code=CV-1234ABCD
 * Validates certificate/portfolio snapshot format.
 * Cloud-backed signature verification activates once Supabase certificates table is populated.
 */
export async function GET(req: NextRequest) {
  const code = (req.nextUrl.searchParams.get("code") ?? "").trim().toUpperCase();
  if (!CODE_RE.test(code)) {
    return NextResponse.json(
      { validFormat: false, error: "Expected certificate code format CV-XXXXXXXX." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    validFormat: true,
    code,
    mode: "local-snapshot",
    message:
      "Format is valid. This code is a local browser progress snapshot; cryptographic server-side issuance activates once partner verification is enabled in Supabase.",
  });
}
