
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Respondent = {
  id: string;
  nama_lengkap: string;
  email: string;
  usia: number;
  kelas: string;
  sekolah: string;
};

export default function DataRespondenPage() {
  const [search, setSearch] = useState("");
  const [respondents, setRespondents] = useState<Respondent[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  
useEffect(() => {
  async function getRespondents() {
    try {
      const response = await fetch("/api/admin/responden");
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.error || "Gagal mengambil data responden.");
      } else {
        setRespondents(result.data || []);
      }
    } catch {
      setMessage("Terjadi kesalahan saat mengambil data responden.");
    }

    setLoading(false);
  }

  getRespondents();
}, []);


  const urutanKelas: Record<string, number> = {
  "X 7": 1,
  "X 8": 2,
  "X 9": 3,
};

const filteredRespondents = respondents
  .filter((item) =>
    item.nama_lengkap.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a, b) => {
    const kelasA = urutanKelas[a.kelas] ?? 99;
    const kelasB = urutanKelas[b.kelas] ?? 99;

    if (kelasA !== kelasB) {
      return kelasA - kelasB;
    }

    return a.nama_lengkap.localeCompare(b.nama_lengkap, "id");
  });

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
          <p className="font-bold text-[#FF6848]">KIDNEYCARE • ADMIN</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#27345C] sm:text-4xl">
            Data Responden 👩‍🎓
          </h1>
          <p className="mt-2 text-[#59647D]">
            Lihat dan pantau data siswa yang terdaftar di KidneyCare.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#D9F3E6] bg-white p-6">
            <p className="font-semibold text-[#7A8499]">Total Responden</p>
            <p className="mt-2 text-3xl font-extrabold text-[#008F61]">
              {respondents.length}
            </p>
            <p className="mt-1 text-sm text-[#7A8499]">Siswa terdaftar</p>
          </div>

          <div className="rounded-2xl border-2 border-[#D9F3E6] bg-white p-6">
            <p className="font-semibold text-[#7A8499]">Asal Sekolah</p>
            <p className="mt-2 text-xl font-extrabold text-[#27345C]">
              SMAN 5 Surakarta
            </p>
            <p className="mt-1 text-sm text-[#7A8499]">Lokasi responden penelitian</p>
          </div>
        </div>

        <section className="rounded-[2rem] border-2 border-[#D9F3E6] bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-extrabold text-[#27345C]">
                Daftar Responden
              </h2>
              <p className="mt-1 text-sm text-[#7A8499]">
                Informasi akun siswa yang telah terdaftar.
              </p>
            </div>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama responden..."
              className="w-full rounded-xl border-2 border-[#D9E8DF] px-4 py-3 text-[#27345C] outline-none focus:border-[#00C878] sm:max-w-xs"
            />
          </div>

          {loading ? (
            <div className="py-12 text-center font-bold text-[#008F61]">
              Memuat data responden... 💚
            </div>
          ) : message ? (
            <div className="rounded-2xl bg-red-50 px-4 py-8 text-center text-red-600">
              {message}
            </div>
          ) : filteredRespondents.length === 0 ? (
            <div className="rounded-2xl bg-[#F5FBF7] px-4 py-12 text-center">
              <div className="text-5xl">👥</div>
              <p className="mt-4 font-bold text-[#27345C]">
                {search ? "Responden tidak ditemukan" : "Belum ada data responden"}
              </p>
              <p className="mt-2 text-sm text-[#7A8499]">
                {search
                  ? "Coba periksa kembali nama yang dicari."
                  : "Data siswa yang mendaftar akan ditampilkan di bagian ini."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead>
                  <tr className="bg-[#E9FAF0] text-[#008F61]">
                    <th className="rounded-l-xl p-4">No.</th>
                    <th className="p-4">Nama Lengkap</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Usia</th>
                    <th className="p-4">Kelas</th>
                    <th className="rounded-r-xl p-4">Sekolah</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRespondents.map((item, index) => (
                    <tr key={item.id} className="border-b border-[#E9F1EC] text-[#27345C]">
                      <td className="p-4">{index + 1}</td>
                      <td className="p-4 font-bold">{item.nama_lengkap}</td>
                      <td className="p-4">{item.email}</td>
                      <td className="p-4">{item.usia} tahun</td>
                      <td className="p-4">{item.kelas}</td>
                      <td className="p-4">{item.sekolah}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
