
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  try {
    // Memeriksa konfigurasi keamanan admin
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!secret) {
      return NextResponse.json(
        { error: "Pengaturan keamanan belum tersedia." },
        { status: 500 }
      );
    }

    // Memeriksa cookie sesi admin
    const cookieStore = await cookies();
    const session = cookieStore.get("admin_session")?.value;

    if (!session) {
      return NextResponse.json(
        { error: "Akses ditolak." },
        { status: 401 }
      );
    }

    const parts = session.split(":");

    if (parts.length !== 3) {
      return NextResponse.json(
        { error: "Sesi tidak valid." },
        { status: 401 }
      );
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
      !Number.isFinite(Number(expires)) ||
      Number(expires) < Date.now()
    ) {
      return NextResponse.json(
        { error: "Sesi admin tidak valid atau sudah berakhir." },
        { status: 401 }
      );
    }

    // Koneksi Supabase khusus server
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json(
        { error: "Konfigurasi Supabase belum lengkap." },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, serviceKey);

    // Mengambil riwayat login responden
   const { data, error } = await supabase
  .from("riwayat_login")
  .select(`
    id,
    responden_id,
    email,
    nama_pengguna,
    peran,
    waktu_login,
    responden:responden_id (
      kelas
    )
  `)
  .order("waktu_login", { ascending: false });

if (error) {
  console.error("Gagal mengambil riwayat login:", error);

  return NextResponse.json(
    { error: "Gagal mengambil riwayat login." },
    { status: 500 }
  );
}

    return NextResponse.json({
      data: data || [],
    });
  } catch (error) {
    console.error("Kesalahan API riwayat login:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
