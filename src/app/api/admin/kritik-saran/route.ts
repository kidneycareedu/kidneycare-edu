
import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

function verifyAdmin(request: NextRequest) {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) return false;

  const session = request.cookies.get("admin_session")?.value;

  if (!session) return false;

  const parts = session.split(":");

  if (parts.length !== 3) return false;

  const [role, expires, signature] = parts;

  if (role !== "admin") return false;

  const expiry = Number(expires);

  if (!Number.isFinite(expiry) || expiry <= Date.now()) {
    return false;
  }

  const expectedSignature = createHmac("sha256", secret)
    .update(`${role}:${expires}`)
    .digest("hex");

  const signatureBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expectedSignature, "hex");

  if (signatureBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(signatureBuffer, expectedBuffer);
}

function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw new Error("Konfigurasi Supabase belum lengkap.");
  }

  return createClient(supabaseUrl, serviceKey);
}

// Mengambil seluruh data kritik dan saran
export async function GET(request: NextRequest) {
  if (!verifyAdmin(request)) {
    return NextResponse.json(
      { message: "Akses ditolak." },
      { status: 401 }
    );
  }

  try {
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("kritik_saran")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Gagal mengambil kritik dan saran:", error);

    return NextResponse.json(
      { message: "Gagal mengambil data kritik dan saran." },
      { status: 500 }
    );
  }
}

// Mengubah status kritik dan saran
export async function PATCH(request: NextRequest) {
  if (!verifyAdmin(request)) {
    return NextResponse.json(
      { message: "Akses ditolak." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !["baru", "sudah dibaca"].includes(status)) {
      return NextResponse.json(
        { message: "Data yang dikirim tidak valid." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("kritik_saran")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      message: "Status berhasil diperbarui.",
      data,
    });
  } catch (error) {
    console.error("Gagal memperbarui status:", error);

    return NextResponse.json(
      { message: "Gagal memperbarui status." },
      { status: 500 }
    );
  }
}

// Menghapus data kritik dan saran
export async function DELETE(request: NextRequest) {
  if (!verifyAdmin(request)) {
    return NextResponse.json(
      { message: "Akses ditolak." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { message: "ID data tidak ditemukan." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    const { error } = await supabase
      .from("kritik_saran")
      .delete()
      .eq("id", id);

    if (error) throw error;

    return NextResponse.json({
      message: "Data berhasil dihapus.",
    });
  } catch (error) {
    console.error("Gagal menghapus data:", error);

    return NextResponse.json(
      { message: "Gagal menghapus data." },
      { status: 500 }
    );
  }
}
