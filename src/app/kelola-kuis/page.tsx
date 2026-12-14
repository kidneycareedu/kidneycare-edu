
"use client";

import { useState } from "react";
import Link from "next/link";

type Question = {
  id: number;
  question: string;
  options: string[];
  answer: string;
  category: string;
};

export default function KelolaKuisPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("A");
  const [category, setCategory] = useState("Pengenalan Ginjal");
  const [editingId, setEditingId] = useState<number | null>(null);

  const letters = ["A", "B", "C", "D"];

  function resetForm() {
    setQuestion("");
    setOptions(["", "", "", ""]);
    setAnswer("A");
    setCategory("Pengenalan Ginjal");
    setEditingId(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!question.trim() || options.some((item) => !item.trim())) {
      alert("Lengkapi pertanyaan dan semua pilihan jawaban!");
      return;
    }

    if (editingId !== null) {
      setQuestions((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { id: editingId, question, options, answer, category }
            : item
        )
      );
    } else {
      setQuestions((prev) => [
        ...prev,
        {
          id: Date.now(),
          question,
          options,
          answer,
          category,
        },
      ]);
    }

    resetForm();
  }

  function handleEdit(item: Question) {
    setQuestion(item.question);
    setOptions([...item.options]);
    setAnswer(item.answer);
    setCategory(item.category);
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    if (confirm("Yakin ingin menghapus pertanyaan ini?")) {
      setQuestions((prev) => prev.filter((item) => item.id !== id));
    }
  }

  return (
    <main className="min-h-screen bg-[#F2FFF8] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/dashboard-admin"
          className="mb-6 inline-flex items-center gap-2 font-bold text-[#008F61] hover:text-[#006B49]"
        >
          ← Kembali ke Dashboard
        </Link>

        <div className="mb-8">
          <p className="font-bold text-[#FF6848]">KIDNEYCARE • ADMIN</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#27345C] sm:text-4xl">
            Kelola Kuis ✨
          </h1>
          <p className="mt-2 text-[#59647D]">
            Buat dan atur pertanyaan kuis seputar kesehatan ginjal.
          </p>
        </div>

        <section className="rounded-[2rem] border-2 border-[#D9F3E6] bg-white p-5 shadow-sm sm:p-8">
          <h2 className="mb-6 text-xl font-extrabold text-[#008F61]">
            {editingId !== null ? "Edit Pertanyaan" : "Tambah Pertanyaan Baru"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block font-bold text-[#27345C]">
                Kategori Materi
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border-2 border-[#D9E8DF] bg-white p-3 text-[#27345C] outline-none focus:border-[#00C878]"
              >
                <option>Pengenalan Ginjal</option>
                <option>Gagal Ginjal Kronis</option>
                <option>Faktor Risiko</option>
                <option>Upaya Pencegahan</option>
                <option>Menjaga Kesehatan Ginjal</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-bold text-[#27345C]">
                Pertanyaan
              </label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Tuliskan pertanyaan kuis..."
                rows={3}
                className="w-full rounded-xl border-2 border-[#D9E8DF] p-3 text-[#27345C] outline-none focus:border-[#00C878]"
              />
            </div>

            <div>
              <label className="mb-3 block font-bold text-[#27345C]">
                Pilihan Jawaban
              </label>
              <div className="space-y-3">
                {options.map((option, index) => (
                  <div key={letters[index]} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDF9E9] font-extrabold text-[#008F61]">
                      {letters[index]}
                    </span>
                    <input
                      value={option}
                      onChange={(e) =>
                        setOptions((prev) =>
                          prev.map((item, i) =>
                            i === index ? e.target.value : item
                          )
                        )
                      }
                      placeholder={`Pilihan jawaban ${letters[index]}`}
                      className="min-w-0 flex-1 rounded-xl border-2 border-[#D9E8DF] p-3 text-[#27345C] outline-none focus:border-[#00C878]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block font-bold text-[#27345C]">
                Jawaban yang Benar
              </label>
              <select
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full rounded-xl border-2 border-[#D9E8DF] bg-white p-3 text-[#27345C] outline-none focus:border-[#00C878]"
              >
                {letters.map((letter) => (
                  <option key={letter} value={letter}>
                    {letter}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="rounded-xl bg-[#00C878] px-6 py-3 font-extrabold text-white transition hover:bg-[#00A965]"
              >
                {editingId !== null ? "Simpan Perubahan" : "+ Tambahkan Pertanyaan"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl bg-[#FFF0D6] px-6 py-3 font-bold text-[#A65B00]"
                >
                  Batal Edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="mt-8 rounded-[2rem] border-2 border-[#D9F3E6] bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#27345C]">
              Daftar Pertanyaan
            </h2>
            <span className="rounded-full bg-[#DDF9E9] px-4 py-2 text-sm font-bold text-[#008F61]">
              {questions.length} Pertanyaan
            </span>
          </div>

          {questions.length === 0 ? (
            <div className="rounded-2xl bg-[#F5FBF7] px-4 py-12 text-center">
              <div className="text-5xl">📝</div>
              <p className="mt-4 font-bold text-[#27345C]">
                Belum ada pertanyaan kuis
              </p>
              <p className="mt-2 text-sm text-[#7A8499]">
                Pertanyaan yang ditambahkan akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((item, index) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#D9E8DF] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#FF6848]">
                      Pertanyaan {index + 1}
                    </span>
                    <span className="rounded-full bg-[#FFF3D6] px-3 py-1 text-xs font-bold text-[#A65B00]">
                      {item.category}
                    </span>
                  </div>

                  <p className="mt-3 font-bold text-[#27345C]">
                    {item.question}
                  </p>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {item.options.map((option, i) => (
                      <p
                        key={i}
                        className={`rounded-lg p-3 text-sm ${
                          item.answer === letters[i]
                            ? "bg-[#DDF9E9] font-bold text-[#008F61]"
                            : "bg-[#F5F7FA] text-[#59647D]"
                        }`}
                      >
                        {letters[i]}. {option}
                        {item.answer === letters[i] ? " ✓" : ""}
                      </p>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="rounded-lg bg-[#FFF3D6] px-4 py-2 text-sm font-bold text-[#A65B00]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="rounded-lg bg-[#FFE8E5] px-4 py-2 text-sm font-bold text-[#D94B3D]"
                    >
                      Hapus
                    </button>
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
