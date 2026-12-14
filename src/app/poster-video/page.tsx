
"use client";

import { useState } from "react";
import Link from "next/link";

type Media = {
  id: number;
  title: string;
  category: string;
  type: string;
  url: string;
};

export default function PosterVideoPage() {
  const [mediaList, setMediaList] = useState<Media[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Kesehatan Ginjal");
  const [type, setType] = useState("Poster");
  const [url, setUrl] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (editingId !== null) {
      setMediaList((current) =>
        current.map((item) =>
          item.id === editingId
            ? { ...item, title, category, type, url }
            : item
        )
      );
      setMessage("Media berhasil diperbarui.");
      setEditingId(null);
    } else {
      setMediaList((current) => [
        ...current,
        { id: Date.now(), title, category, type, url },
      ]);
      setMessage("Media berhasil ditambahkan.");
    }

    setTitle("");
    setCategory("Kesehatan Ginjal");
    setType("Poster");
    setUrl("");
  }

  function handleEdit(item: Media) {
    setTitle(item.title);
    setCategory(item.category);
    setType(item.type);
    setUrl(item.url);
    setEditingId(item.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    if (window.confirm("Yakin ingin menghapus media ini?")) {
      setMediaList((current) => current.filter((item) => item.id !== id));
      setMessage("Media berhasil dihapus.");
    }
  }

  function handleCancel() {
    setTitle("");
    setCategory("Kesehatan Ginjal");
    setType("Poster");
    setUrl("");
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
          <h1 className="text-xl font-black text-[#008C59]">KidneyCare</h1>
          <p className="text-xs font-bold text-[#82908B]">
            Pengelolaan Poster & Video
          </p>
        </div>

        <Link
          href="/dashboard-admin"
          className="rounded-xl bg-[#D9F9E9] px-5 py-3 text-sm font-black text-[#008C59] hover:bg-[#BFF2D9]"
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
            Kelola Poster & Video 🎬
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#718078]">
            Tambahkan dan atur media edukasi kesehatan ginjal untuk
            responden KidneyCare.
          </p>
        </div>

        {/* FORM */}
        <section className="rounded-[2rem] border-4 border-white bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-xl font-black text-[#008C59]">
            {editingId !== null ? "Edit Media" : "Tambah Media Baru"}
          </h3>

          <p className="mt-2 text-sm text-[#82908B]">
            Lengkapi informasi poster atau video yang ingin ditampilkan.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            <div>
              <label className="mb-2 block text-sm font-extrabold">
                Judul Media
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masukkan judul poster atau video"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-extrabold">
                Jenis Media
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={inputClass}
              >
                <option>Poster</option>
                <option>Video</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-extrabold">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputClass}
              >
                <option>Kesehatan Ginjal</option>
                <option>Gagal Ginjal Kronis</option>
                <option>Faktor Risiko</option>
                <option>Upaya Pencegahan</option>
                <option>Menjaga Kesehatan Ginjal</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-extrabold">
                {type === "Poster" ? "URL Gambar Poster" : "URL Video"}
              </label>
              <input
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={
                  type === "Poster"
                    ? "https://contoh.com/poster.jpg"
                    : "https://youtube.com/watch?v=..."
                }
                className={inputClass}
              />
              <p className="mt-2 text-xs text-[#82908B]">
                Masukkan tautan langsung ke gambar atau tautan video yang
                dapat diakses.
              </p>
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
                {editingId !== null ? "Simpan Perubahan" : "Tambah Media 💚"}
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

        {/* DAFTAR MEDIA */}
        <section className="mt-8 rounded-[2rem] border-4 border-white bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-black text-[#008C59]">
                Daftar Poster & Video
              </h3>
              <p className="mt-1 text-sm text-[#82908B]">
                Media yang sudah ditambahkan.
              </p>
            </div>

            <span className="rounded-full bg-[#D9F9E9] px-4 py-2 text-xs font-black text-[#008C59]">
              {mediaList.length} Media
            </span>
          </div>

          {mediaList.length === 0 ? (
            <div className="mt-6 rounded-2xl border-2 border-dashed border-[#DCEFE4] bg-[#F8FFFB] px-5 py-12 text-center">
              <span className="text-5xl">🎬</span>
              <p className="mt-4 font-black text-[#008C59]">
                Belum Ada Media
              </p>
              <p className="mt-2 text-sm text-[#82908B]">
                Poster dan video yang ditambahkan akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {mediaList.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border-2 border-[#E5F5EC] bg-[#F8FFFB]"
                >
                  {item.type === "Poster" ? (
                    <img
  src={item.url}
  alt={item.title}
  width={600}
  height={400}
  className="h-48 w-full object-contain bg-white"
/>
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-[#E0F5FF]">
                      <span className="text-6xl">▶️</span>
                    </div>
                  )}

                  <div className="p-5">
                    <span className="text-xs font-black text-[#00A968]">
                      {item.type.toUpperCase()} · {item.category}
                    </span>

                    <h4 className="mt-2 font-black text-[#27345C]">
                      {item.title}
                    </h4>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block break-all text-xs font-bold text-[#1686B7] hover:underline"
                    >
                      Buka media ↗
                    </a>

                    <div className="mt-4 flex gap-2">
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
        © KidneyCare — Happy kidneys, happy life! 💚
      </footer>

    </main>
  );
}
