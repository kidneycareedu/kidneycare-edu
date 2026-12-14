
import { NextRequest, NextResponse } from "next/server";

async function createSignature(payload: string, secret: string) {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload)
  );

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function proxy(request: NextRequest) {
  const session = request.cookies.get("admin_session")?.value;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!session || !secret) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  const parts = session.split(":");

  if (parts.length !== 3) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  const [role, expires, signature] = parts;
  const payload = `${role}:${expires}`;

  const expectedSignature = await createSignature(payload, secret);

  const validSignature =
    signature.length === expectedSignature.length &&
    Array.from(signature).every(
      (char, index) => char === expectedSignature[index]
    );

  if (
    role !== "admin" ||
    !validSignature ||
    !Number.isFinite(Number(expires)) ||
    Number(expires) < Date.now()
  ) {
    const response = NextResponse.redirect(
      new URL("/admin", request.url)
    );

    response.cookies.delete("admin_session");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard-admin/:path*",
    "/data-responden/:path*",
    "/hasil-progres/:path*",
    "/kelola-materi/:path*",
    "/kelola-kuis/:path*",
    "/poster-video/:path*",
  ],
};
