
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type DetailResponden = {
  id: string;
  nama: string;
  kelas: string;
  totalPencatatan: number;
  tanggalTerakhir: string | null;
};

type Materi = {
  id: string;
  kode: string;
  judul: string;
  totalPencatatan: number;
  totalResponden: number;
  detailResponden: DetailResponden[];
};

type ProgresPosterVideo = {
  totalPencatatan: number;
  totalResponden: number;
  detailResponden: DetailResponden[];
};

type DetailMiniGame = {
  id: string;
  respondenId: string;
  nama: string;
  kelas: string;
  poin: number;
  tanggal: string;
};

type DataMiniGame = {
  totalPencatatan: number;
  totalResponden: number;
  detailResponden: DetailMiniGame[];
};

type MiniGames = {
  kidneyDetective: DataMiniGame;
  kidneyAdventure: DataMiniGame;
};

const warnaMateri = [
  "#00A86B",
  "#D99A00",
  "#009BD0",
  "#9152D8",
  "#E34F78",
];

const dataMiniGameKosong: DataMiniGame = {
  totalPencatatan: 0,
  totalResponden: 0,
  detailResponden: [],
};

function formatTanggal(tanggal: string | null) {
  if (!tanggal) return "-";

  return (
    new Intl.DateTimeFormat("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Jakarta",
    }).format(new Date(tanggal)) + " WIB"
  );
}

export default function HasilProgresPage() {
  const [materi, setMateri] = useState<Materi[]>([]);

  const [posterVideo, setPosterVideo] =
    useState<ProgresPosterVideo>({
      totalPencatatan: 0,
      totalResponden: 0,
      detailResponden: [],
    });

  const [miniGames, setMiniGames] = useState<MiniGames>({
    kidneyDetective: dataMiniGameKosong,
    kidneyAdventure: dataMiniGameKosong,
  });
  const [totalResponden, setTotalResponden] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function ambilProgres() {
      try {
        const response = await fetch("/api/admin/progres-materi");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Gagal mengambil data progres.");
        }

        setMateri(result.data || []);

        setPosterVideo(
          result.posterVideo || {
            totalPencatatan: 0,
            totalResponden: 0,
            detailResponden: [],
          }
        );
        setTotalResponden(result.totalResponden || 0);

        setMiniGames({
          kidneyDetective:
            result.miniGames?.kidneyDetective || dataMiniGameKosong,
          kidneyAdventure:
            result.miniGames?.kidneyAdventure || dataMiniGameKosong,
        });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat mengambil data."
        );
      } finally {
        setLoading(false);
      }
    }

    ambilProgres();
  }, []);

  const urutanKelas: Record<string, number> = {
    "X 7": 1,
    "X 8": 2,
    "X 9": 3,
  };

  const urutkanResponden = (daftar: DetailResponden[]) => {
    return [...daftar].sort((a, b) => {
      const kelasA = urutanKelas[a.kelas] ?? 99;
      const kelasB = urutanKelas[b.kelas] ?? 99;

      if (kelasA !== kelasB) {
        return kelasA - kelasB;
      }

      return a.nama.localeCompare(b.nama, "id");
    });
  };

  const urutkanMiniGames = (daftar: DetailMiniGame[]) => {
    return [...daftar].sort((a, b) => {
      const kelasA = urutanKelas[a.kelas] ?? 99;
      const kelasB = urutanKelas[b.kelas] ?? 99;

      if (kelasA !== kelasB) {
        return kelasA - kelasB;
      }

      const perbandinganNama = a.nama.localeCompare(b.nama, "id");

      if (perbandinganNama !== 0) {
        return perbandinganNama;
      }

      return (
        new Date(b.tanggal).getTime() -
        new Date(a.tanggal).getTime()
      );
    });
  };

  const totalMateri = materi.reduce(
    (total, item) => total + item.totalPencatatan,
    0
  );

  const totalPencatatan =
    totalMateri + posterVideo.totalPencatatan;

  const seluruhRiwayatMiniGames = [
    ...miniGames.kidneyDetective.detailResponden,
    ...miniGames.kidneyAdventure.detailResponden,
  ];

  const jumlahRespondenMiniGames = new Set(
    seluruhRiwayatMiniGames.map((item) => item.respondenId)
  ).size;

  const rataRataPoin =
    seluruhRiwayatMiniGames.length > 0
      ? Math.round(
          seluruhRiwayatMiniGames.reduce(
            (total, item) => total + item.poin,
            0
          ) / seluruhRiwayatMiniGames.length
        )
      : 0;

  const daftarPermainan = [
    {
      id: "kidney-detective",
      judul: "Kidney Detective",
      deskripsi: "Riwayat permainan investigasi kesehatan ginjal.",
      emoji: "🔎",
      warna: "#D99A00",
      latar: "#FFF9E9",
      border: "#F5E6B9",
      data: miniGames.kidneyDetective,
    },
    {
      id: "kidney-adventure",
      judul: "Kidney Adventure",
      deskripsi: "Riwayat permainan petualangan menjaga kesehatan ginjal.",
      emoji: "🏰",
      warna: "#9152D8",
      latar: "#F7F1FF",
      border: "#E7D8FA",
      data: miniGames.kidneyAdventure,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F2FFF8] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard-admin"
          className="mb-6 inline-flex items-center gap-2 font-bold text-[#008F61] hover:text-[#006B49]"
        >
          ← Kembali ke Dashboard
        </Link>

        <div className="mb-8">
          <p className="font-bold text-[#FF6848]">
            KIDNEYCARE • ADMIN
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#27345C] sm:text-4xl">
            Hasil & Progres 📊
          </h1>
          <p className="mt-2 text-[#59647D]">
            Pantau perkembangan responden dalam mengikuti edukasi kesehatan ginjal.
          </p>
        </div>

        {/* Ringkasan */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border-2 border-[#D9F3E6] bg-white p-6">
            <p className="font-semibold text-[#7A8499]">
              Total Responden
            </p>
            <p className="mt-3 text-3xl font-extrabold text-[#008F61]">
            {loading ? "—" : totalResponden}
            </p>
            <p className="mt-1 text-sm text-[#7A8499]">
              Siswa terdaftar
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#D9F3E6] bg-white p-6">
            <p className="font-semibold text-[#7A8499]">
              Responden Bermain Mini Games
            </p>
            <p className="mt-3 text-3xl font-extrabold text-[#FF6848]">
              {loading ? "—" : jumlahRespondenMiniGames}
            </p>
            <p className="mt-1 text-sm text-[#7A8499]">
              Responden yang menyelesaikan permainan
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#D9F3E6] bg-white p-6">
            <p className="font-semibold text-[#7A8499]">
              Rata-rata Poin Mini Games
            </p>
            <p className="mt-3 text-3xl font-extrabold text-[#A45AFF]">
              {loading ? "—" : rataRataPoin}
            </p>
            <p className="mt-1 text-sm text-[#7A8499]">
              Dari seluruh riwayat permainan
            </p>
          </div>
        </section>

        {/* Progres Materi */}
        <section className="mt-8 rounded-[2rem] border-2 border-[#D9F3E6] bg-white p-5 shadow-sm sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#27345C]">
                Progres Edukasi Responden
              </h2>
              <p className="mt-2 text-sm text-[#7A8499]">
                Aktivitas responden pada setiap materi edukasi KidneyCare.
              </p>
            </div>

            <div className="w-fit rounded-xl bg-[#E9F9F0] px-4 py-2">
              <p className="text-xs font-semibold text-[#54816A]">
                Total Pencatatan
              </p>
              <p className="text-2xl font-extrabold text-[#008F61]">
                {loading ? "—" : totalPencatatan}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center font-semibold text-[#008F61]">
              Memuat data progres...
            </div>
          ) : error ? (
            <div className="mt-6 rounded-2xl bg-red-50 p-5 text-center text-sm font-semibold text-red-600">
              {error}
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {materi.map((item, index) => {
                const color = warnaMateri[index % warnaMateri.length];

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#E1F1E7] bg-[#F8FCF9] p-4 sm:p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <span
                          className="shrink-0 rounded-lg px-3 py-1.5 text-sm font-extrabold"
                          style={{
                            backgroundColor: `${color}18`,
                            color,
                          }}
                        >
                          {item.kode}
                        </span>

                        <h3 className="pt-1 font-bold text-[#27345C]">
                          {item.judul}
                        </h3>
                      </div>

                      <div className="flex gap-5 pl-1 sm:pl-0">
                        <div>
                          <p className="text-xs text-[#7A8499]">
                            Pencatatan
                          </p>
                          <p className="text-lg font-extrabold text-[#008F61]">
                            {item.totalPencatatan}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-[#7A8499]">
                            Responden
                          </p>
                          <p className="text-lg font-extrabold text-[#27345C]">
                            {item.totalResponden}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 overflow-hidden rounded-xl border border-[#E1F1E7] bg-white">
                      <div className="border-b border-[#E1F1E7] bg-[#F0FAF4] px-4 py-3">
                        <h4 className="font-extrabold text-[#326448]">
                          👥 Detail Responden
                        </h4>
                      </div>

                      {item.detailResponden.length === 0 ? (
                        <p className="p-5 text-center text-sm text-[#7A8499]">
                          Belum ada responden yang mengakses materi ini.
                        </p>
                      ) : (
                        <div className="divide-y divide-[#EAF3ED]">
                          {urutkanResponden(item.detailResponden).map(
                            (responden) => (
                              <div
                                key={responden.id}
                                className="grid gap-3 p-4 sm:grid-cols-2"
                              >
                                <div>
                                  <p className="text-xs font-semibold text-[#84908A]">
                                    Nama Responden
                                  </p>
                                  <p className="mt-1 font-bold text-[#27345C]">
                                    {responden.nama}
                                  </p>
                                  <p className="mt-1 text-sm text-[#54816A]">
                                    Kelas {responden.kelas}
                                  </p>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <p className="text-xs font-semibold text-[#84908A]">
                                      Pencatatan
                                    </p>
                                    <p className="mt-1 font-extrabold text-[#008F61]">
                                      {responden.totalPencatatan} kali
                                    </p>
                                  </div>

                                  <div>
                                    <p className="text-xs font-semibold text-[#84908A]">
                                      Terakhir Dicatat
                                    </p>
                                    <p className="mt-1 text-sm font-bold text-[#27345C]">
                                      {formatTanggal(responden.tanggalTerakhir)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Poster & Video */}
              <div className="rounded-2xl border border-[#E1F1E7] bg-[#F8FCF9] p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 rounded-lg bg-[#F2EAFE] px-3 py-1.5 text-sm font-extrabold text-[#9152D8]">
                      PTV-01
                    </span>

                    <h3 className="pt-1 font-bold text-[#27345C]">
                      Poster & Video Edukasi
                    </h3>
                  </div>

                  <div className="flex gap-5 pl-1 sm:pl-0">
                    <div>
                      <p className="text-xs text-[#7A8499]">
                        Pencatatan
                      </p>
                      <p className="text-lg font-extrabold text-[#9152D8]">
                        {posterVideo.totalPencatatan}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#7A8499]">
                        Responden
                      </p>
                      <p className="text-lg font-extrabold text-[#27345C]">
                        {posterVideo.totalResponden}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 overflow-hidden rounded-xl border border-[#E1F1E7] bg-white">
                  <div className="border-b border-[#E1F1E7] bg-[#F5F0FF] px-4 py-3">
                    <h4 className="font-extrabold text-[#6940A0]">
                      👥 Detail Responden
                    </h4>
                  </div>

                  {posterVideo.detailResponden.length === 0 ? (
                    <p className="p-5 text-center text-sm text-[#7A8499]">
                      Belum ada responden yang menyelesaikan Poster & Video.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#EAF3ED]">
                      {urutkanResponden(posterVideo.detailResponden).map(
                        (responden) => (
                          <div
                            key={responden.id}
                            className="grid gap-3 p-4 sm:grid-cols-2"
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#84908A]">
                                Nama Responden
                              </p>
                              <p className="mt-1 font-bold text-[#27345C]">
                                {responden.nama}
                              </p>
                              <p className="mt-1 text-sm text-[#54816A]">
                                Kelas {responden.kelas}
                              </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <p className="text-xs font-semibold text-[#84908A]">
                                  Pencatatan
                                </p>
                                <p className="mt-1 font-extrabold text-[#9152D8]">
                                  {responden.totalPencatatan} kali
                                </p>
                              </div>

                              <div>
                                <p className="text-xs font-semibold text-[#84908A]">
                                  Terakhir Dicatat
                                </p>
                                <p className="mt-1 text-sm font-bold text-[#27345C]">
                                  {formatTanggal(responden.tanggalTerakhir)}
                                </p>
                              </div>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Riwayat Mini Games */}
        <section className="mt-8 rounded-[2rem] border-2 border-[#D9F3E6] bg-white p-5 shadow-sm sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold text-[#27345C]">
              Riwayat Mini Games 🎮
            </h2>
            <p className="mt-2 text-sm text-[#7A8499]">
              Catatan hasil pengerjaan setiap permainan oleh responden.
            </p>
          </div>

          {loading ? (
            <div className="py-12 text-center font-semibold text-[#008F61]">
              Memuat riwayat Mini Games...
            </div>
          ) : error ? (
            <div className="mt-6 rounded-2xl bg-red-50 p-5 text-center text-sm font-semibold text-red-600">
              {error}
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {daftarPermainan.map((game) => (
                <div
                  key={game.id}
                  className="overflow-hidden rounded-2xl border-2"
                  style={{ borderColor: game.border }}
                >
                  <div
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    style={{ backgroundColor: game.latar }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{game.emoji}</span>
                      <div>
                        <h3 className="font-extrabold text-[#27345C]">
                          {game.judul}
                        </h3>
                        <p className="mt-1 text-xs text-[#7A8499]">
                          {game.deskripsi}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-5 pl-1 sm:pl-0">
                      <div>
                        <p className="text-xs text-[#7A8499]">
                          Pencatatan
                        </p>
                        <p
                          className="text-xl font-extrabold"
                          style={{ color: game.warna }}
                        >
                          {game.data.totalPencatatan}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#7A8499]">
                          Responden
                        </p>
                        <p className="text-xl font-extrabold text-[#27345C]">
                          {game.data.totalResponden}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white">
                    {game.data.detailResponden.length === 0 ? (
                      <div className="px-4 py-10 text-center">
                        <div className="text-4xl">
                          {game.emoji}
                        </div>
                        <p className="mt-3 font-bold text-[#27345C]">
                          Belum ada riwayat permainan
                        </p>
                        <p className="mt-1 text-sm text-[#7A8499]">
                          Hasil permainan responden akan muncul di sini.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y divide-[#EEF1F4]">
                        {urutkanMiniGames(
                          game.data.detailResponden
                        ).map((responden, index) => (
                          <div
                            key={responden.id}
                            className="grid gap-3 p-4 sm:grid-cols-[1.2fr_0.8fr_1fr] sm:items-center"
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#84908A]">
                                Nama Responden
                              </p>
                              <p className="mt-1 font-bold text-[#27345C]">
                                {responden.nama}
                              </p>
                              <p className="mt-1 text-sm text-[#54816A]">
                                Kelas {responden.kelas}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-[#84908A]">
                                Poin
                              </p>
                              <span
                                className="mt-1 inline-flex rounded-xl px-3 py-1.5 font-extrabold"
                                style={{
                                  backgroundColor: game.latar,
                                  color: game.warna,
                                }}
                              >
                                ⭐ {responden.poin}
                              </span>
                            </div>

                            <div>
                              <p className="text-xs font-semibold text-[#84908A]">
                                Tanggal Pengerjaan
                              </p>
                              <p className="mt-1 text-sm font-bold text-[#27345C]">
                                {formatTanggal(responden.tanggal)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
