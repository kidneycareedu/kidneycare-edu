
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !serviceRoleKey || !anonKey) {
      console.error("Konfigurasi Supabase untuk login belum lengkap.");

      return NextResponse.json(
        { error: "Konfigurasi server belum lengkap." },
        { status: 500 }
      );
    }

    const supabaseAdmin = createClient(
      supabaseUrl,
      serviceRoleKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const supabaseAuth = createClient(
      supabaseUrl,
      anonKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const emailLogin = email.trim();

    // Login menggunakan email dan password KidneyCare
    const { data, error } =
      await supabaseAuth.auth.signInWithPassword({
        email: emailLogin,
        password,
      });

    if (error || !data.session) {
      console.error("LOGIN AUTH ERROR:", {
        message: error?.message,
        status: error?.status,
        code: error?.code,
      });

      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    // Cari identitas responden berdasarkan email
    const { data: profil, error: profilError } =
      await supabaseAdmin
        .from("responden")
        .select("id, email, nama_lengkap")
        .ilike("email", emailLogin)
        .maybeSingle();

    if (profilError || !profil) {
      console.error("Data responden tidak ditemukan:", profilError);

      return NextResponse.json(
        { error: "Data responden tidak ditemukan." },
        { status: 404 }
      );
    }

    // Catat sesi login yang sudah ada
    const { data: sesi, error: sesiError } =
      await supabaseAdmin
        .from("login_sessions")
        .insert({
          responden_id: profil.id,
          aktivitas_terakhir: new Date().toISOString(),
        })
        .select("id")
        .single();

    if (sesiError || !sesi) {
      console.error("Gagal mencatat sesi login:", sesiError);

      return NextResponse.json(
        { error: "Gagal mencatat sesi login." },
        { status: 500 }
      );
    }

    // Catat riwayat login khusus responden
    const { error: riwayatError } =
      await supabaseAdmin
        .from("riwayat_login")
        .insert({
          responden_id: profil.id,
          email: profil.email,
          nama_pengguna: profil.nama_lengkap,
          peran: "responden",
          waktu_login: new Date().toISOString(),
        });

    if (riwayatError) {
      console.error("Gagal mencatat riwayat login:", riwayatError);
    }

    return NextResponse.json({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      session_id: sesi.id,
    });
  } catch (error) {
    console.error("Kesalahan API login:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
