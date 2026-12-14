
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function DashboardResponden() {
  const [nama, setNama] = useState("Teman KidneyCare");
  const [loading, setLoading] = useState(true);
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  
useEffect(() => {
  let interval: ReturnType<typeof setInterval>;

  async function cekSesi() {
    const sessionId = sessionStorage.getItem("kidneycare_session_id");

    if (!sessionId) {
      window.location.href = "/login";
      return;
    }

    try {
      const response = await fetch("/api/aktivitas-sesi", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ session_id: sessionId }),
      });

      if (!response.ok) {
        sessionStorage.removeItem("kidneycare_session_id");
        await supabase.auth.signOut();
        window.location.href = "/login";
      }
    } catch {
      console.log("Gagal memeriksa sesi.");
    }
  }

  async function getProfil() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      window.location.href = "/login";
      return;
    }

    const { data, error } = await supabase
      .from("responden")
      .select("nama_lengkap")
      .eq("id", user.id)
      .maybeSingle();

    if (error) {
      console.log("Gagal mengambil profil:", error.message);
    } else if (data) {
      setNama(data.nama_lengkap);
    } else {
      console.log("Profil responden tidak ditemukan.");
    }

    setLoading(false);

    await cekSesi();

    interval = setInterval(cekSesi, 60 * 1000);
  }

  getProfil();

  return () => {
    if (interval) clearInterval(interval);
  };
}, []);

async function handleLogout() {
  const sessionId = sessionStorage.getItem("kidneycare_session_id");

  if (sessionId) {
    await fetch("/api/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ session_id: sessionId }),
    });

    sessionStorage.removeItem("kidneycare_session_id");
  }

  await supabase.auth.signOut();
  window.location.href = "/login";
}

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF3D6]">
        <p className="font-bold text-[#008C59]">Menyiapkan dashboardmu... 💚</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-br from-[#E6FFB8] via-[#FFF3D6] to-[#C8F5FF]">
      <header className="flex items-center justify-between gap-2 bg-white/80 px-3 py-2 shadow-sm sm:px-10 sm:py-4">

  {/* TOMBOL MENU DAN LOGO */}
  <div className="flex shrink-0 items-center gap-2">
    <button
      onClick={() => setMenuTerbuka(true)}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#BFE5CF] bg-[#E8F7ED] text-xl font-bold text-[#176B4A] transition hover:bg-[#D8F0E1] sm:h-11 sm:w-11"
      aria-label="Buka menu"
    >
      ☰
    </button>

    <Link href="/" className="flex shrink-0 items-center gap-1.5">
      <Image
        src="/images/logo-kidneycare.png"
        alt="Logo KidneyCare"
        width={180}
        height={70}
        className="h-auto w-12 aspect-[18/7] object-contain sm:w-16"
      />
      <span className="text-base font-black tracking-tight text-[#008C59] sm:text-xl">
        KidneyCare
      </span>
    </Link>
  </div>

  {/* PROFIL DAN KELUAR */}
  <div className="flex items-center gap-1">
    <Link
      href="/profil-responden"
      className="shrink-0 rounded-full border-2 border-[#7BC8F6] bg-[#E6F6FF] px-2 py-1 text-xs font-bold text-[#087FA5] transition hover:bg-[#D2EEFF] sm:px-5"
    >
      👤 Profil
    </Link>

    <button
      onClick={handleLogout}
      className="shrink-0 rounded-full border-2 border-[#00C878] px-2 py-1 text-xs font-bold text-[#008C59] transition hover:bg-[#D9F9E9] sm:px-5"
    >
      Keluar
    </button>
  </div>

</header>

{/* SIDEBAR JELAJAHI KIDNEYCARE */}
{menuTerbuka && (
  <div className="fixed inset-0 z-50">

    {/* BACKGROUND GELAP */}
    <button
      onClick={() => setMenuTerbuka(false)}
      className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
      aria-label="Tutup menu"
    />

    {/* PANEL SIDEBAR */}
    <aside className="absolute left-0 top-0 flex h-full w-[ min(82%,320px)] flex-col rounded-r-[2rem] bg-gradient-to-b from-[#F0FAF3] via-white to-[#E5F5EB] p-5 shadow-2xl">

      {/* JUDUL */}
      <div className="mb-7 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#65A982]">🌿 KidneyCare</p>
          <h2 className="mt-1 text-lg font-black text-[#176B4A]">
            Jelajahi KidneyCare
          </h2>
        </div>

        <button
          onClick={() => setMenuTerbuka(false)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl font-bold text-[#43865F] shadow-sm hover:bg-[#DDF1E4]"
          aria-label="Tutup"
        >
          ×
        </button>
      </div>

      {/* DAFTAR MENU */}
      <nav className="flex flex-col gap-2">

        <Link
          href="/dashboard-responden"
          onClick={() => setMenuTerbuka(false)}
          className="flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 font-bold text-[#28734D] shadow-sm transition hover:bg-[#DDF1E4]"
        >
          <span className="text-xl">🏠</span>
          Dashboard
        </Link>

        <Link
          href="/edukasi"
          onClick={() => setMenuTerbuka(false)}
          className="flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 font-bold text-[#28734D] shadow-sm transition hover:bg-[#DDF1E4]"
        >
          <span className="text-xl">📚</span>
          Materi Edukasi
        </Link>

        <Link
          href="/poster-video-responden"
          onClick={() => setMenuTerbuka(false)}
          className="flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 font-bold text-[#28734D] shadow-sm transition hover:bg-[#DDF1E4]"
        >
          <span className="text-xl">🎨</span>
          Poster & Video
        </Link>

        <Link
          href="/mini-games"
          onClick={() => setMenuTerbuka(false)}
          className="flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 font-bold text-[#28734D] shadow-sm transition hover:bg-[#DDF1E4]"
        >
          <span className="text-xl">🧩</span>
          Mini Games
        </Link>

        <Link
          href="/profil-responden"
          onClick={() => setMenuTerbuka(false)}
          className="flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 font-bold text-[#28734D] shadow-sm transition hover:bg-[#DDF1E4]"
        >
          <span className="text-xl">👤</span>
          Profil Responden
        </Link>

        <Link
          href="/contact-person"
          onClick={() => setMenuTerbuka(false)}
          className="flex items-center gap-3 rounded-2xl bg-white/80 p-3.5 font-bold text-[#28734D] shadow-sm transition hover:bg-[#DDF1E4]"
        >
          <span className="text-xl">💌</span>
          Contact Person
        </Link>

      </nav>

      {/* DEKORASI BAWAH */}
      <div className="mt-auto rounded-2xl bg-[#DDF1E4] p-4 text-center">
        <p className="text-sm font-extrabold text-[#28734D]">
          Yuk, jaga kesehatan ginjal! 💚
        </p>
        <p className="mt-1 text-xs text-[#527565]">
          Happy kidneys, happy life!
        </p>
      </div>

    </aside>
  </div>
)}

<section className="mx-auto max-w-6xl px-3 py-7 sm:px-6 sm:py-10 lg:px-10">

  {/* BANNER SELAMAT DATANG */}
  <div className="relative overflow-hidden rounded-[1.7rem] border border-[#CDEBDD] bg-gradient-to-br from-[#DDF8E9] via-[#C9F0DE] to-[#D9F2F5] p-5 shadow-lg sm:rounded-[2rem] sm:p-10">
    <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/40 sm:h-56 sm:w-56" />
    <div className="pointer-events-none absolute -bottom-12 left-1/3 h-28 w-28 rounded-full bg-[#A9E4CE]/40 sm:h-44 sm:w-44" />
    <div className="pointer-events-none absolute right-8 top-8 text-2xl opacity-50 sm:right-16 sm:text-4xl">✦</div>
    <div className="pointer-events-none absolute bottom-5 right-8 text-xl opacity-50 sm:right-24 sm:text-3xl">✧</div>

    <div className="relative">
      <span className="inline-block rounded-full bg-white/75 px-3 py-1.5 text-[10px] font-extrabold tracking-wide text-[#28734D] shadow-sm sm:px-4 sm:py-2 sm:text-sm">
        💚 DASHBOARD RESPONDEN
      </span>

      <h1 className="mt-4 text-2xl font-black leading-tight text-[#176B4A] sm:mt-5 sm:text-5xl">
        Halo, {nama}! 👋
      </h1>

      <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#46685A] sm:mt-4 sm:text-lg">
        Selamat datang di KidneyCare. Yuk, kenali dan jaga kesehatan
        ginjalmu mulai dari sekarang!
      </p>

      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/60 px-3 py-1.5 text-[10px] font-bold text-[#28734D] sm:mt-6 sm:px-4 sm:py-2 sm:text-sm">
        🌱 Belajar sehat dimulai dari sekarang!
      </div>
    </div>
  </div>

  {/* FAKTA GAGAL GINJAL KRONIS */}
  <section className="mt-8 sm:mt-12">
    <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#EFF8FF] to-[#E8F5FF] p-4 sm:mb-6 sm:rounded-3xl sm:p-6">
      <div className="pointer-events-none absolute -right-5 -top-8 h-24 w-24 rounded-full bg-[#C9E4FF]/50 sm:h-36 sm:w-36" />

      

<div className="relative">
  <span className="text-[10px] font-extrabold tracking-widest text-[#36865B] sm:text-xs">
    🌿 KENALI FAKTANYA
  </span>

  <h2 className="mt-2 text-lg font-black text-[#176B4A] sm:text-2xl">
    Fakta Gagal Ginjal Kronis
  </h2>

  <p className="mt-2 text-xs leading-relaxed text-[#527565] sm:max-w-3xl sm:text-base">
    Menjaga kesehatan ginjal sejak usia remaja penting dilakukan
    untuk mengurangi risiko gagal ginjal kronis di kemudian hari.
    Yuk, kenali gambaran kasus gagal ginjal kronis melalui data berikut!
  </p>
</div>

    </div>


<div className="flex flex-col gap-3">

  {/* INDONESIA */}
  <div className="flex items-center gap-3 rounded-2xl border border-[#DCEBE2] bg-[#F0F8F2] p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDF1E4] text-2xl sm:h-14 sm:w-14 sm:text-3xl">
      🗺️
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[9px] font-extrabold tracking-wider text-[#28734D] sm:text-xs">INDONESIA</p>
      <h3 className="mt-0.5 text-xl font-black leading-tight text-[#24513D] sm:text-2xl">
        638.178 <span className="text-[10px] font-bold text-[#28734D] sm:text-sm">jiwa</span>
      </h3>
      <p className="mt-1 text-[10px] leading-relaxed text-[#536B5E] sm:text-sm">
        Kasus gagal ginjal kronis di Indonesia.
      </p>
    </div>
  </div>

  {/* USIA MUDA */}
  <div className="flex items-center gap-3 rounded-2xl border border-[#DCE8F1] bg-[#F0F7FC] p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0EFF9] text-2xl sm:h-14 sm:w-14 sm:text-3xl">
      🧑‍🤝‍🧑
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[9px] font-extrabold tracking-wider text-[#39769B] sm:text-xs">USIA MUDA</p>
      <h3 className="mt-0.5 text-xl font-black leading-tight text-[#315F7A] sm:text-2xl">
        133.587 <span className="text-[10px] font-bold text-[#39769B] sm:text-sm">jiwa</span>
      </h3>
      <p className="mt-1 text-[10px] leading-relaxed text-[#536B7A] sm:text-sm">
        Kasus pada usia 15–24 tahun di Indonesia.
      </p>
    </div>
  </div>

  {/* JAWA TENGAH */}
  <div className="flex items-center gap-3 rounded-2xl border border-[#E8DFF2] bg-[#F7F2FC] p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEE5F8] text-2xl sm:h-14 sm:w-14 sm:text-3xl">
      📍
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[9px] font-extrabold tracking-wider text-[#8063A8] sm:text-xs">JAWA TENGAH</p>
      <h3 className="mt-0.5 text-xl font-black leading-tight text-[#624B83] sm:text-2xl">
        88.180 <span className="text-[10px] font-bold text-[#8063A8] sm:text-sm">jiwa</span>
      </h3>
      <p className="mt-1 text-[10px] leading-relaxed text-[#6B6178] sm:text-sm">
        Kasus gagal ginjal kronis di Jawa Tengah.
      </p>
    </div>
  </div>

  {/* PERINGKAT DUNIA */}
  <div className="flex items-center gap-3 rounded-2xl border border-[#F1E2D5] bg-[#FFF6EF] p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEBDD] text-2xl sm:h-14 sm:w-14 sm:text-3xl">
      🩺
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[9px] font-extrabold tracking-wider text-[#B87545] sm:text-xs">PERINGKAT DUNIA</p>
      <h3 className="mt-0.5 text-xl font-black leading-tight text-[#94613D] sm:text-2xl">
        Ke-9
      </h3>
      <p className="mt-1 text-[10px] leading-relaxed text-[#796557] sm:text-sm">
        Gagal ginjal kronis sebagai penyebab kematian di dunia.
      </p>
    </div>
  </div>

</div>

    <p className="mt-4 rounded-xl bg-[#F0F6FC] px-3 py-2 text-center text-[9px] italic leading-relaxed text-[#718096] sm:text-xs">
      Sumber: Global Burden of Disease (GBD) 2023; Survei Kesehatan Indonesia (SKI) 2023.
    </p>
  </section>

  {/* MENU KEGIATAN */}
  <div className="mt-9 sm:mt-12">
    <div className="mb-5">
      <span className="text-[10px] font-extrabold tracking-widest text-[#4A9B75] sm:text-xs">
        🌈 WAKTUNYA BELAJAR
      </span>
      <h2 className="mt-2 text-xl font-black text-[#24513D] sm:text-2xl">
        Yuk, Mulai Belajar!
      </h2>
      <p className="mt-1 text-xs text-[#607568] sm:text-base">
        Pilih kegiatan edukasi yang ingin kamu ikuti.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

      <Link href="/edukasi" className="group min-w-0 rounded-2xl border-2 border-white bg-gradient-to-br from-[#E0F8E9] to-[#CFF0DC] p-3.5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl sm:p-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-xl shadow-sm sm:h-12 sm:w-12 sm:text-3xl">📚</div>
        <h3 className="mt-3 text-sm font-black text-[#168052] sm:mt-4 sm:text-xl">Materi</h3>
        <p className="mt-2 text-[10px] leading-relaxed text-[#536B5E] sm:text-sm">
          Pelajari informasi seputar kesehatan ginjal.
        </p>
        <p className="mt-3 text-[10px] font-extrabold text-[#168052] sm:text-xs">Mulai belajar →</p>
      </Link>

      <Link href="/poster-video-responden" className="group min-w-0 rounded-2xl border-2 border-white bg-gradient-to-br from-[#E1F4FF] to-[#D0EAFE] p-3.5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl sm:p-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-xl shadow-sm sm:h-12 sm:w-12 sm:text-3xl">🎨</div>
        <h3 className="mt-3 text-sm font-black text-[#087FA5] sm:mt-4 sm:text-xl">Poster & Video</h3>
        <p className="mt-2 text-[10px] leading-relaxed text-[#536B7B] sm:text-sm">
          Lihat media edukasi yang menarik.
        </p>
        <p className="mt-3 text-[10px] font-extrabold text-[#087FA5] sm:text-xs">Lihat sekarang →</p>
      </Link>

      <Link href="/mini-games" className="group min-w-0 rounded-2xl border-2 border-white bg-gradient-to-br from-[#FFF2D8] to-[#FFE9C0] p-3.5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl sm:p-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-xl shadow-sm sm:h-12 sm:w-12 sm:text-3xl">🧩</div>
        <h3 className="mt-3 text-sm font-black text-[#A56A12] sm:mt-4 sm:text-xl">Mini Games</h3>
        <p className="mt-2 text-[10px] leading-relaxed text-[#786044] sm:text-sm">
          Uji pengetahuanmu tentang kesehatan ginjal.
        </p>
        <p className="mt-3 text-[10px] font-extrabold text-[#A56A12] sm:text-xs">Main sekarang →</p>
      </Link>

      <Link href="/contact-person" className="group min-w-0 rounded-2xl border-2 border-white bg-gradient-to-br from-[#FFE7F0] to-[#FBD8E8] p-3.5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl sm:p-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 text-xl shadow-sm sm:h-12 sm:w-12 sm:text-3xl">💌</div>
        <h3 className="mt-3 text-sm font-black text-[#C02F78] sm:mt-4 sm:text-xl">Contact Person</h3>
        <p className="mt-2 text-[10px] leading-relaxed text-[#79566A] sm:text-sm">
          Hubungi pengelola KidneyCare.
        </p>
        <p className="mt-3 text-[10px] font-extrabold text-[#C02F78] sm:text-xs">Hubungi kami →</p>
      </Link>

    </div>
  </div>

</section>


      <footer className="px-5 py-7 text-center text-sm font-semibold text-[#536477]">
        KidneyCare — Happy kidneys, happy life! 💚
      </footer>
    </main>
  );
}
