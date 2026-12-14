
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  try {
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!secret) {
      return NextResponse.json(
        { error: "Pengaturan keamanan belum tersedia." },
        { status: 500 }
      );
    }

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

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json(
        { error: "Konfigurasi Supabase belum lengkap." },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, serviceKey);

    // Mengambil seluruh riwayat aktivitas materi
    const { data: aktivitas, error: aktivitasError } = await supabase
      .from("riwayat_aktivitas_materi")
      .select("materi_id, responden_id, waktu_aktivitas");

    if (aktivitasError) {
      return NextResponse.json(
        { error: "Gagal mengambil riwayat aktivitas materi." },
        { status: 500 }
      );
    }

    // Mengambil riwayat Poster & Video yang dihitung admin
    const { data: aktivitasPosterVideo, error: posterVideoError } =
      await supabase
        .from("riwayat_progres_poster_video")
        .select("id, responden_id, diperbarui")
        .eq("selesai", true)
        .eq("dihitung_admin", true);

    if (posterVideoError) {
      return NextResponse.json(
        { error: "Gagal mengambil riwayat Poster & Video." },
        { status: 500 }
      );
    }

    // Mengambil riwayat Mini Games
    const { data: aktivitasMiniGames, error: miniGamesError } =
      await supabase
        .from("riwayat_mini_games")
        .select("id, responden_id, game_slug, score, completed_at")
        .order("completed_at", { ascending: false });

    if (miniGamesError) {
      return NextResponse.json(
        { error: "Gagal mengambil riwayat Mini Games." },
        { status: 500 }
      );
    }

    // Mengambil identitas responden
    const { data: responden, error: respondenError } = await supabase
      .from("responden")
      .select("id, nama_lengkap, kelas");

    if (respondenError) {
      return NextResponse.json(
        { error: "Gagal mengambil identitas responden." },
        { status: 500 }
      );
    }

    const daftarMateri = [
      {
        id: "d9d4fac5-a197-402d-8438-655ad0c85493",
        kode: "MTR-01",
        judul: "Pengertian Gagal Ginjal Kronis",
      },
      {
        id: "ed3b6e2e-cf47-4155-ac32-1d26b2365faa",
        kode: "MTR-02",
        judul: "Faktor Risiko Gagal Ginjal Kronis",
      },
      {
        id: "49fb88f5-80e3-4b6b-ab1c-4f4004582d94",
        kode: "MTR-03",
        judul: "Tanda dan Gejala Gagal Ginjal Kronis",
      },
      {
        id: "505966ea-429e-4aac-af03-d998b6c93ab3",
        kode: "MTR-04",
        judul: "Komplikasi Gagal Ginjal Kronis",
      },
      {
        id: "2faad295-be58-4a5c-8292-18129ccc4b65",
        kode: "MTR-05",
        judul: "Pencegahan Gagal Ginjal Kronis",
      },
    ];

    // Mengolah progres Materi 1–5
    const progres = daftarMateri.map((materi) => {
      const aktivitasMateri = (aktivitas || []).filter(
        (item) => item.materi_id === materi.id
      );

      const kelompokResponden = new Map<string, number>();

      aktivitasMateri.forEach((item) => {
        kelompokResponden.set(
          item.responden_id,
          (kelompokResponden.get(item.responden_id) || 0) + 1
        );
      });

      const detailResponden = Array.from(
        kelompokResponden.entries()
      ).map(([respondenId, jumlah]) => {
        const identitas = (responden || []).find(
          (item) => item.id === respondenId
        );

        const aktivitasTerakhir = aktivitasMateri
          .filter((item) => item.responden_id === respondenId)
          .sort(
            (a, b) =>
              new Date(b.waktu_aktivitas).getTime() -
              new Date(a.waktu_aktivitas).getTime()
          )[0];

        return {
          id: respondenId,
          nama: identitas?.nama_lengkap || "Data responden tidak ditemukan",
          kelas: identitas?.kelas || "-",
          totalPencatatan: jumlah,
          tanggalTerakhir: aktivitasTerakhir?.waktu_aktivitas || null,
        };
      });

      return {
        ...materi,
        totalPencatatan: aktivitasMateri.length,
        totalResponden: detailResponden.length,
        detailResponden,
      };
    });

    // Mengolah progres Poster & Video
    const kelompokPosterVideo = new Map<string, number>();

    (aktivitasPosterVideo || []).forEach((item) => {
      kelompokPosterVideo.set(
        item.responden_id,
        (kelompokPosterVideo.get(item.responden_id) || 0) + 1
      );
    });

    const detailPosterVideo = Array.from(
      kelompokPosterVideo.entries()
    ).map(([respondenId, jumlah]) => {
      const identitas = (responden || []).find(
        (item) => item.id === respondenId
      );

      const riwayatTerakhir = (aktivitasPosterVideo || [])
        .filter((item) => item.responden_id === respondenId)
        .sort(
          (a, b) =>
            new Date(b.diperbarui).getTime() -
            new Date(a.diperbarui).getTime()
        )[0];

      return {
        id: respondenId,
        nama: identitas?.nama_lengkap || "Data responden tidak ditemukan",
        kelas: identitas?.kelas || "-",
        totalPencatatan: jumlah,
        tanggalTerakhir: riwayatTerakhir?.diperbarui || null,
      };
    });

    const posterVideo = {
      totalPencatatan: (aktivitasPosterVideo || []).length,
      totalResponden: detailPosterVideo.length,
      detailResponden: detailPosterVideo,
    };

    // Mengolah riwayat setiap Mini Game
    const olahMiniGame = (gameSlug: string) => {
      const riwayatGame = (aktivitasMiniGames || []).filter(
        (item) => item.game_slug === gameSlug
      );

      // Maksimal 3 riwayat per responden untuk setiap permainan
      const jumlahPerResponden = new Map<string, number>();

      const riwayatTerbatas = riwayatGame.filter((item) => {
        const jumlah = jumlahPerResponden.get(item.responden_id) || 0;

        if (jumlah >= 3) {
          return false;
        }

        jumlahPerResponden.set(item.responden_id, jumlah + 1);
        return true;
      });

      const detailResponden = riwayatTerbatas.map((item) => {
        const identitas = (responden || []).find(
          (res) => res.id === item.responden_id
        );

        return {
          id: item.id,
          respondenId: item.responden_id,
          nama: identitas?.nama_lengkap || "Data responden tidak ditemukan",
          kelas: identitas?.kelas || "-",
          poin: item.score,
          tanggal: item.completed_at,
        };
      });

      return {
        totalPencatatan: detailResponden.length,
        totalResponden: new Set(
          detailResponden.map((item) => item.respondenId)
        ).size,
        detailResponden,
      };
    };

    const miniGames = {
      kidneyDetective: olahMiniGame("kidney-detective"),
      kidneyAdventure: olahMiniGame("kidney-adventure"),
    };

    return NextResponse.json({
  data: progres,
  posterVideo,
  miniGames,
  totalResponden: (responden || []).length,
});
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
