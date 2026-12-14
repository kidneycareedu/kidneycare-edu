
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const avatarPilihan = [
  { id: "kira", nama: "Kira", src: "/avatar/kira.png" },
  { id: "kiko", nama: "Kiko", src: "/avatar/kiko.png" },
  { id: "kiddy", nama: "Kiddy", src: "/avatar/kiddy.png" },
];

const aktivitas = [
  { nama: "Materi 1", emoji: "📖", warna: "bg-[#E1F9E9]" },
  { nama: "Materi 2", emoji: "🌱", warna: "bg-[#DDF5FF]" },
  { nama: "Materi 3", emoji: "💧", warna: "bg-[#FFF0CE]" },
  { nama: "Materi 4", emoji: "🫘", warna: "bg-[#EDE5FF]" },
  { nama: "Materi 5", emoji: "💚", warna: "bg-[#FFE3F0]" },
  { nama: "Poster & Video", emoji: "🎨", warna: "bg-[#DDF5FF]" },
];

export default function ProfilResponden() {
  const [profil, setProfil] = useState({
    nama: "Teman KidneyCare",
    usia: "-",
    kelas: "-",
    sekolah: "-",
  });

  const [avatar, setAvatar] = useState("cewek1");
  const [tersimpan, setTersimpan] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [loading, setLoading] = useState(true);

  const [aktivitasSelesai, setAktivitasSelesai] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  const [miniGamesSelesai, setMiniGamesSelesai] = useState(false);

  const progres = Math.round(
    (aktivitasSelesai.filter(Boolean).length / aktivitas.length) * 100
  );

  useEffect(() => {
    async function ambilProfil() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      const { data, error } = await supabase
        .from("responden")
        .select("nama_lengkap, usia, kelas, sekolah")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        console.error("Gagal mengambil profil:", error.message);
      }

      if (data) {
        setProfil({
          nama: data.nama_lengkap || "Teman KidneyCare",
          usia: data.usia ? `${data.usia} tahun` : "-",
          kelas: data.kelas || "-",
          sekolah: data.sekolah || "-",
        });
      }

      // Ambil token login dan session ID
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;

      const sessionId = sessionStorage.getItem(
        "kidneycare_session_id"
      );

      if (token) {
        // Ambil progres Materi 1–5
        const responseMateri = await fetch(
          "/api/aktivitas-materi",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        let materiSelesai: string[] = [];

        if (responseMateri.ok) {
          const hasilMateri = await responseMateri.json();
          materiSelesai = hasilMateri.materiSelesai || [];
        }

        // ID Materi 1–5
        const idMateri = [
          "d9d4fac5-a197-402d-8438-655ad0c85493",
          "ed3b6e2e-cf47-4155-ac32-1d26b2365faa",
          "49fb88f5-80e3-4b6b-ab1c-4f4004582d94",
          "505966ea-429e-4aac-af03-d998b6c93ab3",
          "2faad295-be58-4a5c-8292-18129ccc4b65",
        ];

        // Cek status Materi 1–5
        const statusMateri = idMateri.map((id) =>
          materiSelesai.includes(id)
        );

        // Ambil progres Poster & Video
        let posterVideoSelesai = false;

        if (sessionId) {
          const responsePoster = await fetch(
            "/api/progres-poster-video?mode=profil",
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
                "x-session-id": sessionId,
              },
            }
          );

          const hasilPoster = await responsePoster.json();

console.log("STATUS POSTER VIDEO:", {
  status: responsePoster.status,
  hasil: hasilPoster,
  sessionId,
});

if (responsePoster.ok) {
  posterVideoSelesai = hasilPoster.selesai ?? false;
}

          // Ambil status Mini Games
          const responseMiniGames = await fetch(
            "/api/riwayat-mini-games",
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${token}`,
                "x-session-id": sessionId,
              },
            }
          );

          if (responseMiniGames.ok) {
            const hasilMiniGames = await responseMiniGames.json();
            setMiniGamesSelesai(hasilMiniGames.selesai ?? false);
          }
        }

        // Gabungkan progres 6 aktivitas
        setAktivitasSelesai([
          ...statusMateri,
          posterVideoSelesai,
        ]);
      }

      // Ambil avatar tersimpan
      const avatarTersimpan = localStorage.getItem(
        "kidneycare_avatar"
      );

      if (avatarTersimpan) {
        setAvatar(avatarTersimpan);
      }

      setLoading(false);
    }

    ambilProfil();
  }, []);

  function simpanAvatar() {
    localStorage.setItem("kidneycare_avatar", avatar);
    setTersimpan(true);
    setShowAvatarPicker(false);
  }

  const avatarAktif = avatarPilihan.find(
    (item) => item.id === avatar
  );

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#E9FFF2] px-5">
        <p className="text-lg font-black text-[#008C59]">
          Menyiapkan profilmu... 💚
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-[#DFF7FF] via-[#FFFFE8] to-[#E2FFE9]">

      
{/* HEADER */}
<header className="flex items-center justify-between gap-3 border-b-4 border-white bg-white px-4 py-3 shadow-sm sm:px-7">
  <div className="flex items-center gap-2.5">
    <Image
      src="/images/logo-kidneycare.png"
      alt="Logo KidneyCare"
      width={48}
      height={48}
      className="h-10 w-10 object-contain"
    />

    <div>
      <h1 className="text-lg font-black text-[#008C59]">
        KidneyCare
      </h1>
      <p className="text-[10px] font-bold text-[#82908B]">
        Profil Responden
      </p>
    </div>
  </div>

  <a
    href="/dashboard-responden"
    className="rounded-xl bg-[#D9F9E9] px-3 py-2.5 text-xs font-black text-[#008C59] transition hover:bg-[#BFF2D9] sm:px-4"
  >
    ← Dashboard
  </a>
</header>

      <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-8 sm:py-10">

        {/* JUDUL */}
        <div className="mb-6 text-center sm:mb-8">
          <div className="text-4xl sm:text-5xl">💚</div>
          <h1 className="mt-2 text-3xl font-black text-[#27345C] sm:text-4xl">
            Profil Saya
          </h1>
          <p className="mt-2 text-sm font-bold text-[#087FA5] sm:text-base">
            Yuk, lihat perjalanan belajarmu di KidneyCare!
          </p>
        </div>

        {/* KARTU PROFIL */}
        <section className="rounded-[1.8rem] border-4 border-white bg-gradient-to-br from-[#F0FFF5] via-[#E0FFF0] to-[#DDF5FF] p-4 shadow-lg sm:rounded-[2.5rem] sm:p-7">

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">

            {/* AVATAR UTAMA */}
            <button
              type="button"
              onClick={() => setShowAvatarPicker(true)}
              className="group relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-[5px] border-[#00C878] bg-white text-7xl shadow-md transition hover:scale-105 sm:h-40 sm:w-40 sm:text-8xl"
              aria-label="Ganti avatar profil"
            >
              {avatarAktif && (
                <div className="absolute inset-0 overflow-hidden rounded-full">
                  <img
  src={avatarAktif.src}
  alt={avatarAktif.nama}
  width={240}
  height={240}
  className="h-full w-full object-cover"
/>
                </div>
              )}

              <div className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-[#00C878] text-lg shadow">
                ✏️
              </div>
            </button>

            {/* INFORMASI RESPONDEN */}
            <div className="w-full min-w-0 flex-1 text-center sm:text-left">
              <p className="text-sm font-extrabold text-[#087FA5]">
                Halo, teman KidneyCare!
              </p>

              <h2 className="mt-1 break-words text-2xl font-black leading-tight text-[#008C59] sm:text-3xl">
                {profil.nama}
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                <div className="rounded-2xl border-2 border-white bg-[#FFF0CE] p-3">
                  <div className="text-2xl">🎂</div>
                  <p className="mt-1 text-xs font-bold text-[#A66A00]">
                    Usia
                  </p>
                  <p className="text-base font-black text-[#805000] sm:text-lg">
                    {profil.usia}
                  </p>
                </div>

                <div className="rounded-2xl border-2 border-white bg-[#EDE5FF] p-3">
                  <div className="text-2xl">🎓</div>
                  <p className="mt-1 text-xs font-bold text-[#7543B8]">
                    Kelas
                  </p>
                  <p className="text-base font-black text-[#56328B] sm:text-lg">
                    {profil.kelas}
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl border-2 border-white bg-[#DDF5FF] p-3 text-left">
                <p className="text-xs font-bold text-[#087FA5]">
                  🏫 Sekolah
                </p>
                <p className="mt-1 break-words text-sm font-black text-[#155A85]">
                  {profil.sekolah}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PILIH AVATAR */}
        {showAvatarPicker && (
          <section className="mt-6 rounded-[1.8rem] border-4 border-white bg-gradient-to-br from-[#F4EEFF] to-[#EAF8FF] p-4 shadow-lg sm:rounded-[2.5rem] sm:p-7">
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-black text-[#56328B] sm:text-2xl">
                ⭐ Pilih Avatar Favoritmu!
              </h2>
              <p className="mt-1 text-sm font-bold leading-relaxed text-[#654C9C]">
                Kamu bisa mengganti avatar kapan saja, lho!
              </p>
            </div>

            {/* PILIHAN AVATAR */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {avatarPilihan.map((item) => {
                const terpilih = avatar === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setAvatar(item.id);
                      setTersimpan(false);
                    }}
                    className={`relative flex min-w-0 flex-col items-center justify-center rounded-3xl border-4 p-3 transition hover:-translate-y-1 ${
                      terpilih
                        ? "border-[#00C878] bg-[#E1F9E9] shadow-md"
                        : "border-white bg-white hover:border-[#B5EBD0]"
                    }`}
                  >
                    {terpilih && (
                      <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#00C878] text-sm text-white shadow">
                        ✓
                      </span>
                    )}

                    <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                      <div className="absolute inset-0 overflow-hidden rounded-full border-[3px] border-[#B5EBD0] bg-[#EAF8FF]">
                        <img
  src={item.src}
  alt={item.nama}
  width={240}
  height={240}
  className="h-full w-full object-cover"
/>
                      </div>
                    </div>

                    <span className="mt-2 text-center text-xs font-black text-[#27345C] sm:text-sm">
                      {item.nama}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* SIMPAN AVATAR */}
            <button
              onClick={simpanAvatar}
              className="mt-5 w-full rounded-full bg-gradient-to-r from-[#00C878] to-[#00BFA5] px-5 py-3.5 text-base font-black text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:text-lg"
            >
              {tersimpan
                ? "✓ Avatar Berhasil Disimpan!"
                : "💚 Simpan Avatar"}
            </button>
          </section>
        )}

        {/* PROGRES BELAJAR */}
        <section className="mt-6 rounded-[1.8rem] border-4 border-white bg-gradient-to-br from-[#E1F9E9] to-[#DDF5FF] p-4 shadow-lg sm:rounded-[2.5rem] sm:p-7">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl">
              📊
            </div>
            <div className="min-w-0">
              <h2 className="text-xl font-black text-[#008C59] sm:text-2xl">
                Progres Belajar
              </h2>
              <p className="text-xs font-bold text-[#087FA5] sm:text-sm">
                Perjalananmu mengenal kesehatan ginjal
              </p>
            </div>
          </div>

          {/* PROGRES BAR */}
          <div className="mt-5 rounded-3xl border-2 border-white bg-white/80 p-4 sm:p-5">
            <div className="flex items-end justify-between gap-2">
              <p className="text-sm font-black text-[#008C59]">
                Progres keseluruhan
              </p>
              <span className="text-3xl font-black text-[#00A96C]">
                {progres}%
              </span>
            </div>

            <div className="mt-3 h-5 overflow-hidden rounded-full bg-[#D5E9DF]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00C878] to-[#8BE89B] transition-all duration-500"
                style={{ width: `${progres}%` }}
              />
            </div>

            <p className="mt-3 text-center text-sm font-bold text-[#087FA5]">
              Semangat terus belajar! 💪
            </p>
          </div>

          {/* DAFTAR AKTIVITAS */}
          <div className="mt-4 space-y-2.5">
            {aktivitas.map((item, index) => {
              const selesai = aktivitasSelesai[index];

              return (
                <div
                  key={item.nama}
                  className={`flex min-w-0 items-center gap-3 rounded-2xl border-2 border-white p-3 ${item.warna}`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                    {item.emoji}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-black text-[#27345C] sm:text-base">
                      {item.nama}
                    </h3>
                    <p className="text-xs font-bold text-[#087FA5]">
                      Kegiatan {index + 1} dari 6
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1.5 text-xs font-black ${
                      selesai
                        ? "bg-[#00C878] text-white"
                        : "bg-white text-[#A66A00]"
                    }`}
                  >
                    {selesai ? "✓ Selesai" : "Belum"}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-center text-xs font-bold text-[#087FA5]"></p>
        </section>

        {/* STATUS MINI GAMES */}
        <section className="mt-6 rounded-[1.8rem] border-4 border-white bg-gradient-to-r from-[#FFF0CE] to-[#FFE3F0] p-4 shadow-lg sm:rounded-[2.5rem] sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl">
              🏆
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-black text-[#A66A00] sm:text-2xl">
                Status Mini Games
              </h2>
              <p className="text-sm font-bold text-[#805000]">
                Selesaikan salah satu permainan untuk melihat progresmu!
              </p>
            </div>

            <span className="self-start rounded-full border-2 border-white bg-[#F5E3FF] px-4 py-2 text-xs font-black text-[#7543B8] sm:self-center sm:text-sm">
              {miniGamesSelesai
                ? "✓ Sudah Dikerjakan"
                : "Belum Dikerjakan"}
            </span>
          </div>
        </section>

        {/* KEMBALI */}
        <div className="mt-7 text-center">
          <Link
            href="/dashboard-responden"
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#00C878] to-[#00BFA5] px-6 py-3.5 text-sm font-black text-white shadow-md transition hover:-translate-y-1 sm:w-auto sm:px-8 sm:text-base"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="px-4 py-6 text-center text-sm font-bold text-[#008C59]">
        KidneyCare — Happy kidneys, happy life! 💚
      </footer>
    </main>
  );
}
