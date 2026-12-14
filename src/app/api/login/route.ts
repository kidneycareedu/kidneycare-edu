
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const { nama_lengkap, password } = await request.json();

    if (!nama_lengkap || !password) {
      return NextResponse.json(
        { error: "Nama lengkap dan password wajib diisi." },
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

    const supabaseAuth = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data: responden, error: profilError } = await supabaseAdmin
      .from("responden")
      .select("email")
      .ilike("nama_lengkap", nama_lengkap.trim());


    if (profilError || !responden || responden.length === 0) {
      return NextResponse.json(
        { error: "Nama lengkap atau password salah." },
        { status: 401 }
      );
    }

    for (const akun of responden) {
      const { data, error } =
        await supabaseAuth.auth.signInWithPassword({
          email: akun.email,
          password,
        });
if (!error && data.session) {
  const { data: profil, error: profilError } = await supabaseAdmin
    .from("responden")
    .select("id")
    .ilike("email", akun.email)
    .maybeSingle();

  if (profilError || !profil) {
    return NextResponse.json(
      { error: "Data responden tidak ditemukan." },
      { status: 404 }
    );
  }

  const { data: sesi, error: sesiError } = await supabaseAdmin
    .from("login_sessions")
    .insert({
  responden_id: profil.id,
  aktivitas_terakhir: new Date().toISOString(),
})
    .select("id")
    .single();

  if (sesiError || !sesi) {
    return NextResponse.json(
      { error: "Gagal mencatat sesi login." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    session_id: sesi.id,
  });
}
    }

    return NextResponse.json(
      { error: "Nama lengkap atau password salah." },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}