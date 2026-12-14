
"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type RiwayatLogin = {
  id: number;
  responden_id: string | null;
  email: string;
  nama_pengguna: string;
  peran: string;
  waktu_login: string;
  responden:
    | {
        kelas: string | null;
        sekolah: string | null;
      }
    | {
        kelas: string | null;
        sekolah: string | null;
      }[]
    | null;
};

const menus = [
  { name: "Dashboard", icon: "🏠", href: "/dashboard-admin" },
  { name: "Data Responden", icon: "👩‍🎓", href: "/data-responden" },
  { name: "Riwayat Login", icon: "🕒", href: "/riwayat-login" },
  { name: "Hasil & Progres", icon: "📊", href: "/hasil-progres" },
  { name: "Kritik & Saran", icon: "💌", href: "/data-kritik-saran" },
];

export default function RiwayatLoginPage() {
  const [data, setData] = useState<RiwayatLogin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const getRiwayatLogin = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/riwayat-login", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Gagal mengambil riwayat login."
        );
      }

      setData(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat mengambil data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getRiwayatLogin();
  }, [getRiwayatLogin]);

  const filteredData = data.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.nama_pengguna?.toLowerCase().includes(keyword) ||
      item.email?.toLowerCase().includes(keyword)
    );
  });

  function formatTanggal(value: string) {
    return new Date(value).toLocaleString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  function getResponden(item: RiwayatLogin) {
    if (Array.isArray(item.responden)) {
      return item.responden[0] || null;
    }

    return item.responden;
  }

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
            <p className="text-xl font-black text-[#008C59]">
              KidneyCare
            </p>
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
                  menu.name === "Riwayat Login"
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
            <span className="inline-block rounded-full bg-[#D9F9E9] px-4 py-2 text-xs font-black text-[#008C59]">
              PEMANTAUAN RESPONDEN
            </span>

            <h1 className="mt-3 text-3xl font-black text-[#008C59] sm:text-4xl">
              Riwayat Login 🕒
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-[#718078]">
              Pantau aktivitas login responden yang mengakses website
              edukasi KidneyCare.
            </p>
          </div>

          {/* RINGKASAN */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.7rem] border-4 border-white bg-[#D9F9E9] p-5 shadow-sm">
              <span className="text-3xl">👩‍🎓</span>
              <p className="mt-4 text-sm font-bold text-[#43866B]">
                Total Aktivitas Login
              </p>
              <p className="mt-1 text-3xl font-black text-[#008C59]">
                {loading ? "..." : data.length}
              </p>
              <p className="mt-1 text-xs text-[#648477]">
                Jumlah login yang tercatat
              </p>
            </div>

            <div className="rounded-[1.7rem] border-4 border-white bg-[#E0F5FF] p-5 shadow-sm">
              <span className="text-3xl">🔄</span>
              <p className="mt-4 text-sm font-bold text-[#4783A0]">
                Data Ditampilkan
              </p>
              <p className="mt-1 text-3xl font-black text-[#1686B7]">
                {loading ? "..." : filteredData.length}
              </p>
              <p className="mt-1 text-xs text-[#64869A]">
                Sesuai hasil pencarian
              </p>
            </div>
          </div>

          {/* TABEL RIWAYAT */}
          <div className="mt-8 rounded-[2rem] border-4 border-white bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-[#008C59]">
                  Daftar Riwayat Login ✨
                </h2>
                <p className="mt-1 text-xs text-[#82908B]">
                  Aktivitas terbaru ditampilkan terlebih dahulu.
                </p>
              </div>

              <button
                type="button"
                onClick={getRiwayatLogin}
                disabled={loading}
                className="rounded-xl bg-[#D9F9E9] px-4 py-3 text-sm font-black text-[#008C59] transition hover:bg-[#BDF2D7] disabled:opacity-50"
              >
                {loading ? "Memuat..." : "↻ Perbarui"}
              </button>
            </div>

            {/* PENCARIAN */}
            <div className="mt-6">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama responden atau email..."
                className="w-full rounded-2xl border-2 border-[#E5F5EC] bg-[#F8FFFB] px-5 py-3 text-sm text-[#27345C] outline-none transition placeholder:text-[#9AA9A2] focus:border-[#00C878]"
              />
            </div>

            {error && (
              <div className="mt-5 rounded-2xl border-2 border-[#FFD5CA] bg-[#FFF0EC] p-5 text-sm font-semibold text-[#C94F3A]">
                {error}
              </div>
            )}

            {loading ? (
              <div className="py-16 text-center">
                <p className="text-3xl">⏳</p>
                <p className="mt-3 text-sm font-bold text-[#718078]">
                  Sedang memuat riwayat login...
                </p>
              </div>
            ) : !error && filteredData.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-5xl">📭</p>
                <h3 className="mt-4 text-lg font-black text-[#008C59]">
                  Belum Ada Riwayat Login
                </h3>
                <p className="mt-2 text-sm text-[#82908B]">
                  {search
                    ? "Tidak ada data yang cocok dengan pencarian."
                    : "Riwayat login responden akan muncul di sini."}
                </p>
              </div>
            ) : !error ? (
              <div className="mt-6 overflow-x-auto rounded-2xl border-2 border-[#E5F5EC]">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#D9F9E9] text-xs font-black uppercase text-[#008C59]">
                      <th className="px-4 py-4">No.</th>
                      <th className="px-4 py-4">Nama Responden</th>
                      <th className="px-4 py-4">Email</th>
                      <th className="px-4 py-4">Kelas</th>
                      <th className="px-4 py-4">Waktu Login</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredData.map((item, index) => {
                      const profil = getResponden(item);

                      return (
                        <tr
                          key={item.id}
                          className="border-t border-[#E5F5EC] text-sm text-[#52665C] transition hover:bg-[#F8FFFB]"
                        >
                          <td className="px-4 py-4 font-bold">
                            {index + 1}
                          </td>
                          <td className="px-4 py-4 font-extrabold text-[#008C59]">
                            {item.nama_pengguna || "—"}
                          </td>
                          <td className="px-4 py-4">
                            {item.email || "—"}
                          </td>
                          <td className="px-4 py-4">
                            {profil?.kelas || "—"}
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            {formatTanggal(item.waktu_login)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : null}

            <p className="mt-4 text-xs leading-relaxed text-[#82908B]">
              Catatan: Setiap kali responden berhasil login, aktivitas
              tersebut akan dicatat sebagai satu riwayat login.
            </p>
          </div>
        </section>
      </div>

      <footer className="px-5 pb-7 text-center text-xs font-semibold text-[#82908B]">
        © KidneyCare — Happy kidneys, happy life! 💚
      </footer>
    </main>
  );
}
