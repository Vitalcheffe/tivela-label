import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, verifyCredentials } from "@/lib/auth";

const attempts = new Map<string, { count: number; reset: number }>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && now < entry.reset && entry.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { ok: false, error: "Trop de tentatives. Réessayez dans 10 minutes." },
      { status: 429 }
    );
  }

  let user: string | undefined;
  let code: string | undefined;
  try {
    const body = await req.json();
    user = body.user;
    code = body.code;
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide" }, { status: 400 });
  }

  const valid = await verifyCredentials(user, code);
  if (!valid) {
    const next =
      !entry || now >= entry.reset
        ? { count: 1, reset: now + WINDOW_MS }
        : { count: entry.count + 1, reset: entry.reset };
    attempts.set(ip, next);
    return NextResponse.json(
      { ok: false, error: "Identifiants invalides." },
      { status: 401 }
    );
  }

  attempts.delete(ip);
  const token = await createSessionToken(user!.trim().toLowerCase());
  const res = NextResponse.json({ ok: true });
  res.cookies.set("tivela_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
  return res;
}
