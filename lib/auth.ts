/**
 * TIVELA STUDIO — private console authentication.
 * Username + access code; session cookie signed with HMAC-SHA256 (WebCrypto,
 * works in both Node and Edge runtimes).
 *
 * Values can be overridden with environment variables:
 *   ADMIN_USER, ADMIN_CODE_SHA256, ADMIN_PATH, SESSION_SECRET
 */

export const ADMIN_PATH = process.env.ADMIN_PATH || "studio-29b8d2d548ab802b";
export const ADMIN_USER = process.env.ADMIN_USER || "vitalcheffe";
const ADMIN_CODE_SHA256 =
  process.env.ADMIN_CODE_SHA256 ||
  "0b2d9cd7b31a47aeb90ac911b8f889cf873f64d8488a23f66146c0fc79e57f8e";
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  "tivela-session-v1-9f2c4e7a1d5b83a6c0e4f7b2d9a5c8e1f4b7a2d9c6e5f3a1b8d4c7e2f5a9c3e";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

export const SESSION_COOKIE = "tivela_session";

const encoder = new TextEncoder();

function b64url(bytes: ArrayBuffer): string {
  let bin = "";
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlDecode(s: string): string {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  return atob(b64);
}

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(input));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyCredentials(
  user: string | undefined,
  code: string | undefined
): Promise<boolean> {
  if (!user || !code) return false;
  if (user.trim().toLowerCase() !== ADMIN_USER.toLowerCase()) return false;
  const hash = await sha256Hex(code);
  return hash === ADMIN_CODE_SHA256;
}

async function hmac(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(SESSION_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return b64url(sig);
}

export async function createSessionToken(user: string): Promise<string> {
  const payload = JSON.stringify({ u: user, e: Date.now() + SESSION_TTL_MS });
  const bytes = encoder.encode(payload);
  const body = b64url(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer);
  const sig = await hmac(body);
  return `${body}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined
): Promise<string | null> {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = await hmac(body);
  if (expected !== sig) return null;
  try {
    const payload = JSON.parse(b64urlDecode(body)) as { u: string; e: number };
    if (Date.now() > payload.e) return null;
    return payload.u;
  } catch {
    return null;
  }
}
