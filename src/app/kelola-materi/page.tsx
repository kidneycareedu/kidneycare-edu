
"use client";

import { useState } from "react";
import Link from "next/link";

type Material = {
  id: number;
  title: string;
  category: string;
  description: string;
};

export default function KelolaMateriPage() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Pengenalan Ginjal");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (editingId !== null) {
      setMaterials((current) =>
        current.map((item) =>
          item.id === editingId
            ? { ...item, title, category, description }
            : item
        )
      );
      setMessage("Materi berhasil diperbarui.");
      setEditingId(null);
    } else {
      setMaterials((current) => [
        ...current,
        {
          id: Date.now(),
          title,
          category,
          description,
        },
      ]);
      setMessage("Materi berhasil ditambahkan.");
    }

    setTitle("");
    setCategory("Pengenalan Ginjal");
    setDescription("");
  }

  function handleEdit(item: Material) {
    setTitle(item.title);
    setCategory(item.category);
    setDescription(item.description);
    setEditingId(item.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    const confirmed = window.confirm("Yakin ingin menghapus materi ini?");

    if (confirmed) {
      setMaterials((current) => current.filter((item) => item.id !== id));
      setMessage("Materi berhasil dihapus.");
    }
  }

  function handleCancel() {
    setTitle("");
    setCategory("Pengenalan Ginjal");
    setDescription("");
    setEditingId(null);
    setMessage("");
  }

  const inputClass =
    "w-full rounded-xl border-2 border-[#E3EAE7] bg-white px-4 py-3 text-sm text-[#27345C] outline-none transition placeholder:text-[#A0AAB5] focus:border-[#00C878]";

  return (
    <main className="min-h-screen bg-[#F2FFF8] text-[#27345C]">

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-white bg-white px-5 py-4 shadow-sm sm:px-8">
        <div>
          <h1 className="text-xl font-black text-[#008C59]">
            KidneyCare
          </h1>
          <p className="text-xs font-bold text-[#82908B]">
            Pengelolaan Materi Edukasi
          </p>
        </div>

        <Link
          href="/dashboard-admin"
          className="rounded-xl bg-[#D9F9E9] px-5 py-3 text-sm font-black text-[#008C59] transition hover:bg-[#BFF2D9]"
        >
          ← Dashboard Admin
        </Link>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">

        {/* JUDUL */}
        <div className="mb-8">
          <span className="inline-block rounded-full bg-[#FFF0B8] px-4 py-2 text-xs font-black text-[#A87900]">
            RUANG PENGELOLAAN
          </span>

          <h2 className="mt-3 text-3xl font-black text-[#008C59] sm:text-4xl">
            Kelola Materi 📚
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#718078]">
            Tambahkan dan atur materi edukasi kesehatan ginjal untuk
            responden KidneyCare.
          </p>
        </div>

        {/* FORM TAMBAH MATERI */}
        <section className="rounded-[2rem] border-4 border-white bg-white p-6 shadow-sm sm:p-8">

          <h3 className="text-xl font-black text-[#008C59]">
            {editingId !== null ? "Edit Materi" : "Tambah Materi Baru"}
          </h3>

          <p className="mt-2 text-sm text-[#82908B]">
            Lengkapi informasi materi yang ingin ditampilkan.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            <div>
              <label className="mb-2 block text-sm font-extrabold">
                Judul Materi
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masukkan judul materi"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-extrabold">
                Kategori Materi
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClass}
              >
                <option>Pengenalan Ginjal</option>
                <option>Gagal Ginjal Kronis</option>
                <option>Faktor Risiko</option>
                <option>Upaya Pencegahan</option>
                <option>Menjaga Kesehatan Ginjal</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-extrabold">
                Isi Materi
              </label>
              <textarea
                required
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tuliskan isi materi edukasi di sini..."
                className={`${inputClass} resize-y`}
              />
            </div>

            {message && (
              <p className="rounded-xl bg-[#D9F9E9] p-3 text-sm font-bold text-[#008C59]">
                {message}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-[#00C878] to-[#00A968] px-6 py-3 font-black text-white shadow-[0_4px_0_#008C59] transition hover:-translate-y-1"
              >
                {editingId !== null ? "Simpan Perubahan" : "Tambah Materi 💚"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-xl bg-[#FFE7E0] px-6 py-3 font-black text-[#E45B42]"
                >
                  Batal
                </button>
              )}
            </div>

          </form>
        </section>

        {/* DAFTAR MATERI */}
        <section className="mt-8 rounded-[2rem] border-4 border-white bg-white p-6 shadow-sm sm:p-8">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-black text-[#008C59]">
                Daftar Materi
              </h3>
              <p className="mt-1 text-sm text-[#82908B]">
                Materi yang sudah ditambahkan.
              </p>
            </div>

            <span className="rounded-full bg-[#D9F9E9] px-4 py-2 text-xs font-black text-[#008C59]">
              {materials.length} Materi
            </span>
          </div>

          {materials.length === 0 ? (
            <div className="mt-6 rounded-2xl border-2 border-dashed border-[#DCEFE4] bg-[#F8FFFB] px-5 py-12 text-center">
              <span className="text-5xl">📚</span>
              <p className="mt-4 font-black text-[#008C59]">
                Belum Ada Materi
              </p>
              <p className="mt-2 text-sm text-[#82908B]">
                Materi yang kamu tambahkan akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {materials.map((item, index) => (
                <article
                  key={item.id}
                  className="rounded-2xl border-2 border-[#E5F5EC] bg-[#F8FFFB] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-black text-[#00A968]">
                        MATERI {index + 1} · {item.category}
                      </span>

                      <h4 className="mt-2 text-lg font-black text-[#27345C]">
                        {item.title}
                      </h4>

                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#718078]">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="rounded-lg bg-[#E0F5FF] px-3 py-2 text-xs font-black text-[#1686B7]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="rounded-lg bg-[#FFE7E0] px-3 py-2 text-xs font-black text-[#E45B42]"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

        </section>

      </div>

      <footer className="px-5 pb-7 text-center text-xs font-semibold text-[#82908B]">
      KidneyCare — Happy kidneys, happy life! 💚
      </footer>

    </main>
  );
}
