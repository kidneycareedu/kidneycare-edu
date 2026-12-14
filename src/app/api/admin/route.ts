
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (
      !email ||
      !password ||
      email.trim().toLowerCase() !==
        process.env.ADMIN_EMAIL?.trim().toLowerCase() ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return NextResponse.json(
        { error: "Email atau password admin salah." },
        { status: 401 }
      );
    }

    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!secret) {
      return NextResponse.json(
        { error: "Pengaturan keamanan admin belum tersedia." },
        { status: 500 }
      );
    }

    const expires = Date.now() + 8 * 60 * 60 * 1000;
    const payload = `admin:${expires}`;

    const signature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    const cookieStore = await cookies();

    cookieStore.set("admin_session", `${payload}:${signature}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: new Date(expires),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
