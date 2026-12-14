
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const { session_id } = await request.json();

    if (!session_id) {
      return NextResponse.json(
        { error: "ID sesi tidak ditemukan." },
        { status: 400 }
      );
    }

    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const batasWaktu = new Date(Date.now() - 120 * 60 * 1000).toISOString();

    const { data: sesi, error: cekError } = await supabaseAdmin
      .from("login_sessions")
      .select("id, waktu_logout, aktivitas_terakhir")
      .eq("id", session_id)
      .maybeSingle();

    if (cekError || !sesi || sesi.waktu_logout) {
      return NextResponse.json(
        { error: "Sesi tidak aktif." },
        { status: 401 }
      );
    }

    if (sesi.aktivitas_terakhir < batasWaktu) {
      await supabaseAdmin
        .from("login_sessions")
        .update({ waktu_logout: new Date().toISOString() })
        .eq("id", session_id)
        .is("waktu_logout", null);

      return NextResponse.json(
        { error: "Sesi berakhir karena tidak ada aktivitas selama 120 menit (2 jam)." },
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
        { error: "Gagal memperbarui aktivitas." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
