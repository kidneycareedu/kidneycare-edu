
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabaseAdmin(): any {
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

async function validateSession(
  supabase: any,
  sessionId: string,
  token: string
) {
  const { data: authData, error: authError } =
    await supabase.auth.getUser(token);

  if (authError || !authData.user) {
    return { error: "Sesi login tidak valid." };
  }

  const { data: sesi, error } = await supabase
    .from("login_sessions")
    .select("id, responden_id, waktu_logout, aktivitas_terakhir")
    .eq("id", sessionId)
    .eq("responden_id", authData.user.id)
    .maybeSingle();

  if (error || !sesi || sesi.waktu_logout) {
    return { error: "Sesi tidak aktif." };
  }

  const batasWaktu = Date.now() - 24 * 60 * 60 * 1000;

  if (
    !sesi.aktivitas_terakhir ||
    new Date(sesi.aktivitas_terakhir).getTime() < batasWaktu
  ) {
    await supabase
      .from("login_sessions")
      .update({ waktu_logout: new Date().toISOString() })
      .eq("id", sessionId)
      .is("waktu_logout", null);

    return {
      error: "Sesi berakhir karena tidak aktif selama 24 jam.",
    };
  }

  await supabase
    .from("login_sessions")
    .update({ aktivitas_terakhir: new Date().toISOString() })
    .eq("id", sessionId)
    .is("waktu_logout", null);

  return { userId: authData.user.id };
}

// MEMBACA STATUS MINI GAMES
export async function GET(request: Request) {
  try {
    const token = request.headers
      .get("Authorization")
      ?.replace("Bearer ", "");

    const sessionId = request.headers.get("x-session-id");

    if (!token || !sessionId) {
      return NextResponse.json(
        { error: "Sesi login tidak ditemukan." },
        { status: 401 }
      );
    }

    const supabase = getSupabaseAdmin();

    const validation = await validateSession(
      supabase,
      sessionId,
      token
    );

    if ("error" in validation) {
      return NextResponse.json(
        { error: validation.error },
        { status: 401 }
      );
    }

    const { data, error } = await supabase
      .from("riwayat_mini_games")
      .select("id")
      .eq("responden_id", validation.userId)
      .in("game_slug", ["kidney-detective", "kidney-adventure"])
      .limit(1);

    if (error) {
      console.error("ERROR BACA STATUS MINI-GAME:", error);

      return NextResponse.json(
        { error: "Gagal membaca status Mini Games." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      selesai: (data?.length ?? 0) > 0,
    });
  } catch (error) {
    console.error("ERROR GET MINI-GAME:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}

// MENYIMPAN HASIL MINI GAMES
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { session_id, attempt_id, game_slug, score } = body;

    const token = request.headers
      .get("Authorization")
      ?.replace("Bearer ", "");

    if (
      !session_id ||
      !attempt_id ||
      !token ||
      !["kidney-detective", "kidney-adventure"].includes(game_slug) ||
      !Number.isInteger(score) ||
      score < 0
    ) {
      return NextResponse.json(
        { error: "Data permainan tidak valid atau tidak lengkap." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    const validation = await validateSession(
      supabase,
      session_id,
      token
    );

    if ("error" in validation) {
      return NextResponse.json(
        { error: validation.error },
        { status: 401 }
      );
    }

    const { data: existing, error: existingError } = await supabase
      .from("riwayat_mini_games")
      .select("id")
      .eq("attempt_id", attempt_id)
      .maybeSingle();

    if (existingError) {
      console.error("ERROR CEK MINI-GAME:", existingError);

      return NextResponse.json(
        { error: "Gagal memeriksa riwayat permainan." },
        { status: 500 }
      );
    }

    if (existing) {
      return NextResponse.json({
        success: true,
        recorded: true,
        duplicate: true,
      });
    }

    const { count, error: countError } = await supabase
      .from("riwayat_mini_games")
      .select("id", { count: "exact", head: true })
      .eq("responden_id", validation.userId)
      .eq("game_slug", game_slug);

    if (countError) {
      console.error("ERROR HITUNG MINI-GAME:", countError);

      return NextResponse.json(
        { error: "Gagal menghitung riwayat permainan." },
        { status: 500 }
      );
    }

    if ((count ?? 0) >= 3) {
      return NextResponse.json({
        success: true,
        recorded: false,
        message: "Batas riwayat admin sudah tercapai.",
      });
    }

    const { error: insertError } = await supabase
      .from("riwayat_mini_games")
      .insert({
        responden_id: validation.userId,
        session_id,
        attempt_id,
        game_slug,
        score,
        completed_at: new Date().toISOString(),
      });

    if (insertError) {
      console.error("ERROR SIMPAN MINI-GAME:", insertError);

      return NextResponse.json(
        { error: "Gagal menyimpan hasil permainan." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      recorded: true,
    });
  } catch (error) {
    console.error("ERROR API MINI-GAME:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
