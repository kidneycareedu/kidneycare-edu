
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function DashboardAdminPage() {
  const [totalResponden, setTotalResponden] = useState<number | null>(null);

  useEffect(() => {
    async function getTotalResponden() {
      try {
        const response = await fetch("/api/admin/responden");
        const result = await response.json();

        if (response.ok) {
          setTotalResponden(result.data?.length ?? 0);
        }
      } catch (error) {
        console.error("Gagal mengambil total responden:", error);
      }
    }

    getTotalResponden();
  }, []);

  const menus = [
    { name: "Dashboard", icon: "🏠", href: "/dashboard-admin" },
    { name: "Data Responden", icon: "👩‍🎓", href: "/data-responden" },
    { name: "Riwayat Login", icon: "🕒", href: "/riwayat-login" },
    { name: "Hasil & Progres", icon: "📊", href: "/hasil-progres" },
    { name: "Kritik & Saran", icon: "💌", href: "/data-kritik-saran" },
  ];

  return (
    <main className="min-h-screen bg-[#F2FFF8] text-[#27345C]">
      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-white bg-white px-5 py-4 shadow-sm sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-kidneycare.png"
            alt="KidneyCare"
            width={130}
            height={130}
            className="h-14 w-auto object-contain"
            priority
          />
          <div>
            <p className="text-xl font-black text-[#008C59]">KidneyCare</p>
            <p className="text-xs font-bold text-[#82908B]">
              Admin Dashboard
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={async () => {
            await fetch("/api/admin/logout", {
              method: "POST",
            });

            window.location.href = "/admin";
          }}
          className="rounded-xl bg-[#FFE7E0] px-5 py-3 text-sm font-black text-[#E45B42] transition hover:bg-[#FFD5CA]"
        >
          Keluar ↗
        </button>
      </header>

      <div className="mx-auto grid max-w-7xl gap-7 px-5 py-8 sm:px-8 lg:grid-cols-[250px_1fr]">
        {/* SIDEBAR */}
        <aside className="h-fit rounded-[2rem] border-4 border-white bg-white p-5 shadow-sm">
          <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#B8ED00] to-[#00C878] p-5 text-white">
            <p className="text-sm font-bold">Halo, Admin! 👋</p>
            <h2 className="mt-1 text-2xl font-black">
              Selamat Datang
            </h2>
            <p className="mt-2 text-xs font-semibold">
              Kelola edukasi KidneyCare di sini.
            </p>
          </div>

          <p className="mb-3 px-2 text-xs font-black uppercase tracking-wider text-[#9AA9A2]">
            Menu Utama
          </p>

          <nav className="space-y-2">
            {menus.map((menu) => (
              <Link
                key={menu.name}
                href={menu.href}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-extrabold transition ${
                  menu.name === "Dashboard"
                    ? "bg-[#D9F9E9] text-[#008C59]"
                    : "text-[#66756E] hover:bg-[#F2FFF8]"
                }`}
              >
                <span className="text-xl">{menu.icon}</span>
                {menu.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* KONTEN UTAMA */}
        <section className="min-w-0">
          <div className="mb-7">
            <span className="inline-block rounded-full bg-[#FFF0B8] px-4 py-2 text-xs font-black text-[#A87900]">
              RUANG KERJA ADMIN
            </span>

            <h1 className="mt-3 text-3xl font-black text-[#008C59] sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#718078]">
              Pantau dan kelola kegiatan edukasi kesehatan ginjal melalui
              dashboard KidneyCare.
            </p>
          </div>

          {/* KARTU RINGKASAN */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-[1.7rem] border-4 border-white bg-[#D9F9E9] p-5 shadow-sm">
              <span className="text-3xl">👩‍🎓</span>
              <p className="mt-4 text-sm font-bold text-[#43866B]">
                Total Responden
              </p>
              <p className="mt-1 text-3xl font-black text-[#008C59]">
                {totalResponden === null ? "..." : totalResponden}
              </p>
              <p className="mt-1 text-xs text-[#648477]">
                {totalResponden === null
                  ? "Memuat data..."
                  : "Siswa terdaftar"}
              </p>
            </div>

            <div className="rounded-[1.7rem] border-4 border-white bg-[#E0F5FF] p-5 shadow-sm">
              <span className="text-3xl">📚</span>
              <p className="mt-4 text-sm font-bold text-[#4783A0]">
                Materi Edukasi
              </p>
              <p className="mt-1 text-3xl font-black text-[#1686B7]">
                —
              </p>
              <p className="mt-1 text-xs text-[#64869A]">
                Data belum tersedia
              </p>
            </div>

            <div className="rounded-[1.7rem] border-4 border-white bg-[#FFF0D5] p-5 shadow-sm">
              <span className="text-3xl">📝</span>
              <p className="mt-4 text-sm font-bold text-[#A77A36]">
                Kuis
              </p>
              <p className="mt-1 text-3xl font-black text-[#D58A17]">
                —
              </p>
              <p className="mt-1 text-xs text-[#9A8059]">
                Data belum tersedia
              </p>
            </div>
          </div>

          {/* AKSES CEPAT */}
          <div className="mt-8 rounded-[2rem] border-4 border-white bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-black text-[#008C59]">
              Pengelolaan KidneyCare ✨
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#718078]">
              Pilih menu berikut untuk mengelola konten edukasi dan memantau
              perkembangan responden.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {menus.slice(1).map((menu) => (
                <Link
                  key={menu.name}
                  href={menu.href}
                  className="flex items-center gap-3 rounded-2xl border-2 border-[#E5F5EC] bg-[#F8FFFB] p-4 text-left font-extrabold text-[#008C59] transition hover:-translate-y-1 hover:border-[#00C878]"
                >
                  <span className="text-2xl">{menu.icon}</span>
                  <span className="text-sm">{menu.name}</span>
                  <span className="ml-auto">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      <footer className="px-5 pb-7 text-center text-xs font-semibold text-[#82908B]">
        © KidneyCare — Happy kidneys, happy life! 💚
      </footer>
    </main>
  );
}
