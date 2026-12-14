
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

export async function POST(request: Request) {
  try {
    const { session_id, materi_id } = await request.json();

    const token = request.headers
      .get("Authorization")
      ?.replace("Bearer ", "");

    if (!session_id || !materi_id || !token) {
      return NextResponse.json(
        { error: "Data aktivitas tidak lengkap." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    const { data: authData, error: authError } =
      await supabaseAdmin.auth.getUser(token);

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: "Sesi login tidak valid." },
        { status: 401 }
      );
    }

    const { data: sesi, error: sesiError } = await supabaseAdmin
      .from("login_sessions")
      .select("id, responden_id, waktu_logout, aktivitas_terakhir")
      .eq("id", session_id)
      .eq("responden_id", authData.user.id)
      .maybeSingle();

    if (sesiError || !sesi || sesi.waktu_logout) {
      return NextResponse.json(
        { error: "Sesi tidak aktif." },
        { status: 401 }
      );
    }

    const batasWaktu = Date.now() - 120 * 60 * 1000;

    if (
      !sesi.aktivitas_terakhir ||
      new Date(sesi.aktivitas_terakhir).getTime() < batasWaktu
    ) {
      await supabaseAdmin
        .from("login_sessions")
        .update({ waktu_logout: new Date().toISOString() })
        .eq("id", session_id)
        .is("waktu_logout", null);

      return NextResponse.json(
        {
          error: "Sesi berakhir karena tidak aktif selama 120 menit (2 jam).",
        },
        { status: 401 }
      );
    }

    const { error: updateError } = await supabaseAdmin
      .from("login_sessions")
      .update({ aktivitas_terakhir: new Date().toISOString() })
      .eq("id", session_id)
      .is("waktu_logout", null);

    if (updateError) {
      return NextResponse.json(
        { error: "Gagal memperbarui sesi." },
        { status: 500 }
      );
    }

    const { data: berhasil, error } = await supabaseAdmin.rpc(
      "simpan_aktivitas_materi",
      {
        p_sesi_id: session_id,
        p_responden_id: authData.user.id,
        p_materi_id: materi_id,
      }
    );

    if (error) {
      console.error("Gagal mencatat aktivitas materi:", error);

      return NextResponse.json(
        { error: "Gagal menyimpan aktivitas materi." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      tercatat: berhasil,
      pesan: berhasil
        ? "Aktivitas berhasil dicatat."
        : "Batas pencatatan materi sudah mencapai 3 kali.",
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const token = request.headers
      .get("Authorization")
      ?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json(
        { error: "Token tidak ditemukan." },
        { status: 401 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    const { data: authData, error: authError } =
      await supabaseAdmin.auth.getUser(token);

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: "Sesi login tidak valid." },
        { status: 401 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("riwayat_aktivitas_materi")
      .select("materi_id")
      .eq("responden_id", authData.user.id);

    if (error) {
      return NextResponse.json(
        { error: "Gagal mengambil progres materi." },
        { status: 500 }
      );
    }

    const materiSelesai = [
      ...new Set(data?.map((item) => item.materi_id)),
    ];

    return NextResponse.json({ materiSelesai });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
