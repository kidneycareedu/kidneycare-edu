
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
  supabaseAdmin: any,
  sessionId: string,
  token: string
) {
  const { data: authData, error: authError } =
    await supabaseAdmin.auth.getUser(token);

  if (authError || !authData.user) {
    return { error: "Sesi login tidak valid." };
  }

  const { data: sesi, error: sesiError } = await supabaseAdmin
    .from("login_sessions")
    .select("id, responden_id, waktu_logout, aktivitas_terakhir")
    .eq("id", sessionId)
    .eq("responden_id", authData.user.id)
    .maybeSingle();

  if (sesiError || !sesi || sesi.waktu_logout) {
    return { error: "Sesi tidak aktif." };
  }

  const batasWaktu = Date.now() - 24 * 60 * 60 * 1000;

  if (
    !sesi.aktivitas_terakhir ||
    new Date(sesi.aktivitas_terakhir).getTime() < batasWaktu
  ) {
    await supabaseAdmin
      .from("login_sessions")
      .update({
        waktu_logout: new Date().toISOString(),
      })
      .eq("id", sessionId)
      .is("waktu_logout", null);

    return {
      error: "Sesi berakhir karena tidak aktif selama 24 jam.",
    };
  }

  await supabaseAdmin
    .from("login_sessions")
    .update({
      aktivitas_terakhir: new Date().toISOString(),
    })
    .eq("id", sessionId)
    .is("waktu_logout", null);

  return { userId: authData.user.id };
}

export async function POST(request: Request) {
  try {
    const { session_id, selesai } = await request.json();

    const token = request.headers
      .get("Authorization")
      ?.replace("Bearer ", "");

    if (!session_id || typeof selesai !== "boolean" || !token) {
      return NextResponse.json(
        { error: "Data tidak lengkap." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    const validation = await validateSession(
      supabaseAdmin,
      session_id,
      token
    );

    if ("error" in validation) {
      return NextResponse.json(
        { error: validation.error },
        { status: 401 }
      );
    }

    const { data: existing, error: existingError } =
      await supabaseAdmin
        .from("riwayat_progres_poster_video")
        .select("selesai, dihitung_admin")
        .eq("session_id", session_id)
        .eq("responden_id", validation.userId)
        .maybeSingle();

    if (existingError) {
      console.error("ERROR RIWAYAT POSTER VIDEO:", existingError);

      return NextResponse.json(
        { error: "Gagal memeriksa riwayat progres." },
        { status: 500 }
      );
    }

    let dihitungAdmin = existing?.dihitung_admin ?? false;

    if (selesai && !dihitungAdmin) {
      const { count, error: countError } = await supabaseAdmin
        .from("riwayat_progres_poster_video")
        .select("id", { count: "exact", head: true })
        .eq("responden_id", validation.userId)
        .eq("dihitung_admin", true);

      if (countError) {
        console.error("ERROR HITUNG POSTER VIDEO:", countError);

        return NextResponse.json(
          { error: "Gagal menghitung riwayat penyelesaian." },
          { status: 500 }
        );
      }

      dihitungAdmin = (count ?? 0) < 3;
    }

    const { error: historyError } = await supabaseAdmin
      .from("riwayat_progres_poster_video")
      .upsert(
        {
          responden_id: validation.userId,
          session_id,
          selesai,
          dihitung_admin: dihitungAdmin,
          diperbarui: new Date().toISOString(),
        },
        { onConflict: "session_id" }
      );

    if (historyError) {
      console.error("ERROR SIMPAN POSTER VIDEO:", historyError);

      return NextResponse.json(
        { error: "Gagal menyimpan riwayat progres." },
        { status: 500 }
      );
    }

    if (selesai) {
      const { error: progressError } = await supabaseAdmin
        .from("progres_poster_video")
        .upsert(
          {
            responden_id: validation.userId,
            selesai: true,
            diperbarui: new Date().toISOString(),
          },
          { onConflict: "responden_id" }
        );

      if (progressError) {
        console.error("ERROR PROGRES UTAMA:", progressError);

        return NextResponse.json(
          { error: "Gagal memperbarui progres." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      selesai,
      dihitung_admin: dihitungAdmin,
    });
  } catch (error) {
    console.error("ERROR POSTER VIDEO:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const modeProfil = url.searchParams.get("mode") === "profil";

    const sessionId = request.headers.get("x-session-id");

    const token = request.headers
      .get("Authorization")
      ?.replace("Bearer ", "");

    if (!sessionId || !token) {
      return NextResponse.json(
        { error: "Data sesi tidak lengkap." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    const validation = await validateSession(
      supabaseAdmin,
      sessionId,
      token
    );

    if ("error" in validation) {
      return NextResponse.json(
        { error: validation.error },
        { status: 401 }
      );
    }

    // Mode profil: ambil progres keseluruhan yang tersimpan permanen.
    if (modeProfil) {
      const { data, error } = await supabaseAdmin
        .from("progres_poster_video")
        .select("selesai")
        .eq("responden_id", validation.userId)
        .maybeSingle();

      if (error) {
        console.error("ERROR AMBIL PROGRES PROFIL:", error);

        return NextResponse.json(
          { error: "Gagal mengambil progres keseluruhan." },
          { status: 500 }
        );
      }

      return NextResponse.json({
        selesai: data?.selesai ?? false,
      });
    }

    // Mode biasa: ambil status checkbox untuk sesi login saat ini.
    const { data, error } = await supabaseAdmin
      .from("riwayat_progres_poster_video")
      .select("selesai")
      .eq("session_id", sessionId)
      .eq("responden_id", validation.userId)
      .maybeSingle();

    if (error) {
      console.error("ERROR AMBIL POSTER VIDEO:", error);

      return NextResponse.json(
        { error: "Gagal mengambil progres." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      selesai: data?.selesai ?? false,
    });
  } catch (error) {
    console.error("ERROR GET POSTER VIDEO:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
