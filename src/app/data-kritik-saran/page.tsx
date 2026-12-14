
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type KritikSaran = {
  id: string;
  nama: string | null;
  kategori: string;
  pesan: string;
  status: "baru" | "sudah dibaca";
  created_at: string;
};

export default function DataKritikSaranPage() {
  const [data, setData] = useState<KritikSaran[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Semua");
  const [error, setError] = useState("");

  async function ambilData() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/kritik-saran", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          window.location.href = "/admin";
          return;
        }

        throw new Error(result.message || "Gagal mengambil data.");
      }

      setData(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    ambilData();
  }, []);

  async function ubahStatus(item: KritikSaran) {
    const statusBaru =
      item.status === "baru" ? "sudah dibaca" : "baru";

    try {
      const response = await fetch("/api/admin/kritik-saran", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: item.id,
          status: statusBaru,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Gagal mengubah status.");
        return;
      }

      setData((sebelumnya) =>
        sebelumnya.map((pesan) =>
          pesan.id === item.id
            ? { ...pesan, status: statusBaru }
            : pesan
        )
      );
    } catch {
      alert("Terjadi kesalahan saat mengubah status.");
    }
  }

  async function hapusData(id: string) {
    const yakin = window.confirm(
      "Yakin ingin menghapus pesan ini?"
    );

    if (!yakin) return;

    try {
      const response = await fetch("/api/admin/kritik-saran", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Gagal menghapus pesan.");
        return;
      }

      setData((sebelumnya) =>
        sebelumnya.filter((pesan) => pesan.id !== id)
      );
    } catch {
      alert("Terjadi kesalahan saat menghapus pesan.");
    }
  }

  const dataTampil = data.filter((item) => {
    if (filter === "Semua") return true;
    if (filter === "Baru") return item.status === "baru";
    return item.status === "sudah dibaca";
  });

  const jumlahBaru = data.filter(
    (item) => item.status === "baru"
  ).length;

  function formatTanggal(tanggal: string) {
    return new Date(tanggal).toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
    });
  }

  return (
    <main className="min-h-screen bg-[#f4f8f5] text-[#304b3c]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden w-64 shrink-0 bg-white p-6 shadow-sm md:block">
          <Link href="/dashboard-admin">
            <img
  src="/images/logo-kidneycare.png"
  alt="KidneyCare"
  width={180}
  height={70}
  className="mb-10 h-14 w-auto object-contain"
/>
          </Link>

          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
            Menu Admin
          </p>

          <nav className="space-y-2">
            {[
              { nama: "Dashboard", href: "/dashboard-admin", ikon: "🏠" },
              { nama: "Kelola Materi", href: "/kelola-materi", ikon: "📚" },
              { nama: "Poster & Video", href: "/poster-video", ikon: "🎬" },
              { nama: "Kelola Kuis", href: "/kelola-kuis", ikon: "📝" },
              { nama: "Data Responden", href: "/data-responden", ikon: "👥" },
              { nama: "Hasil & Progres", href: "/hasil-progres", ikon: "📊" },
              { nama: "Kritik & Saran", href: "/data-kritik-saran", ikon: "💌" },
            ].map((menu) => (
              <Link
                key={menu.nama}
                href={menu.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  menu.nama === "Kritik & Saran"
                    ? "bg-[#e3f2e8] text-[#39845a]"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                <span>{menu.ikon}</span>
                {menu.nama}
              </Link>
            ))}
          </nav>
        </aside>

        {/* KONTEN */}
        <section className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold text-[#72a889]">
                  ADMIN KIDNEYCARE
                </p>
                <h1 className="text-2xl font-extrabold sm:text-3xl">
                  Kritik & Saran 💌
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                  Kelola pesan dan masukan dari responden.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={ambilData}
                  className="rounded-xl border border-[#d9e8dd] bg-white px-4 py-3 text-sm font-bold text-[#4b8060] hover:bg-[#f0f7f2]"
                >
                  ↻ Refresh
                </button>
                <Link
                  href="/dashboard-admin"
                  className="rounded-xl bg-[#4e956a] px-4 py-3 text-sm font-bold text-white hover:bg-[#3c8057]"
                >
                  ← Dashboard
                </Link>
              </div>
            </div>

            {/* RINGKASAN */}
            <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Total Pesan</p>
                <p className="mt-2 text-3xl font-extrabold text-[#477c59]">
                  {data.length}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Pesan Baru</p>
                <p className="mt-2 text-3xl font-extrabold text-orange-500">
                  {jumlahBaru}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Sudah Dibaca</p>
                <p className="mt-2 text-3xl font-extrabold text-blue-500">
                  {data.length - jumlahBaru}
                </p>
              </div>
            </div>

            {/* FILTER */}
            <div className="mb-5 flex flex-wrap gap-2">
              {["Semua", "Baru", "Sudah Dibaca"].map((pilihan) => (
                <button
                  key={pilihan}
                  onClick={() => setFilter(pilihan)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                    filter === pilihan
                      ? "bg-[#4e956a] text-white shadow-sm"
                      : "bg-white text-gray-500 hover:bg-[#e9f3ec]"
                  }`}
                >
                  {pilihan}
                </button>
              ))}
            </div>

            {/* DAFTAR PESAN */}
            {loading ? (
              <div className="rounded-2xl bg-white p-12 text-center text-gray-500 shadow-sm">
                Memuat data kritik dan saran...
              </div>
            ) : error ? (
              <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                <p className="font-bold text-red-500">{error}</p>
                <button
                  onClick={ambilData}
                  className="mt-4 rounded-xl bg-[#4e956a] px-5 py-2.5 font-bold text-white"
                >
                  Coba Lagi
                </button>
              </div>
            ) : dataTampil.length === 0 ? (
              <div className="rounded-2xl bg-white px-5 py-14 text-center shadow-sm">
                <div className="mb-3 text-5xl">💌</div>
                <h2 className="text-lg font-extrabold">
                  Belum Ada Pesan
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  {filter === "Semua"
                    ? "Pesan dari responden akan muncul di sini."
                    : "Tidak ada pesan dalam kategori status ini."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {dataTampil.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#e6eee8] bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-bold text-[#4e956a]">
                          {item.kategori}
                        </span>

                        <h2 className="mt-3 text-lg font-extrabold">
                          {item.nama?.trim() || "Anonim"}
                        </h2>

                        <p className="mt-1 text-xs text-gray-400">
                          {formatTanggal(item.created_at)}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.status === "baru"
                            ? "bg-orange-100 text-orange-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {item.status === "baru"
                          ? "● Baru"
                          : "✓ Sudah dibaca"}
                      </span>
                    </div>

                    <div className="my-5 rounded-xl bg-[#f7faf7] p-4 text-sm leading-7 text-gray-700">
                      {item.pesan}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => ubahStatus(item)}
                        className="rounded-xl bg-[#e8f3eb] px-4 py-2.5 text-xs font-bold text-[#43815a] hover:bg-[#d9ecdf]"
                      >
                        {item.status === "baru"
                          ? "✓ Tandai Sudah Dibaca"
                          : "↶ Tandai Belum Dibaca"}
                      </button>

                      <button
                        onClick={() => hapusData(item.id)}
                        className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-100"
                      >
                        🗑 Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
