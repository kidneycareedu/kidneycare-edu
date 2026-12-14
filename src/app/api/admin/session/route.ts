
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

export async function GET() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }

  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session")?.value;

  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const parts = session.split(":");

  if (parts.length !== 3) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const [role, expires, signature] = parts;
  const payload = `${role}:${expires}`;

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  const validSignature =
    signature.length === expectedSignature.length &&
    crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

  if (
    role !== "admin" ||
    !validSignature ||
    Number(expires) < Date.now()
  ) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({ authenticated: true });
}
