
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const CONTACT_NAME = "Avanda Faristyanti";
const CONTACT_ROLE = "Tim KidneyCare";
const CONTACT_PHONE = "6285834658508";
const CONTACT_EMAIL = "vandavaristy@gmail.com";

const categories = [
  "Kritik",
  "Saran",
  "Pertanyaan",
  "Kendala penggunaan website",
];

export default function ContactPersonPage() {
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Saran");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);

    if (!pesan.trim()) {
      setFeedback({
        type: "error",
        message: "Pesan belum diisi ya!",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/kritik-saran", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          kategori,
          pesan,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Pesan gagal dikirim.");
      }

      setFeedback({
        type: "success",
        message: "Yeay! Pesan kamu berhasil dikirim. Terima kasih! 💚",
      });

      setNama("");
      setKategori("Saran");
      setPesan("");
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan. Silakan coba lagi.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f3faf3] text-[#315541]">

      {/* HEADER */}
      <header className="relative z-10 border-b border-[#e0efdf] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-8 md:py-4">

          <Link
            href="/dashboard-responden"
            className="shrink-0"
          >
            <Image
              src="/images/logo-kidneycare.png"
              alt="KidneyCare"
              width={145}
              height={48}
              className="h-8 w-auto object-contain sm:h-10"
            />
          </Link>

          <Link
            href="/dashboard-responden"
            className="shrink-0 rounded-full border border-[#cce5cf] px-3 py-2 text-xs font-bold text-[#386c4c] transition hover:bg-[#eff8ef] sm:px-4 sm:text-sm"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-4 pb-10 pt-8 sm:px-6 sm:pt-12 md:px-8 md:pb-14 md:pt-16">

        <div className="pointer-events-none absolute -left-20 top-10 h-52 w-52 rounded-full bg-[#f8e9a9]/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-32 h-64 w-64 rounded-full bg-[#cdebd0]/60 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">

          {/* HERO CONTENT */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">

            {/* TEXT */}
            <div className="text-center md:text-left">

              <span className="inline-block rounded-full bg-[#e2f3e2] px-4 py-2 text-xs font-bold text-[#36734c] sm:text-sm">
                💌 We’re Here for You!
              </span>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#285b43] sm:text-4xl md:text-5xl">
                Let’s Talk!
                <span className="mt-1 block text-[#70a875]">
                  Hubungi Kami
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#52715d] sm:text-base md:mx-0">
                Punya pertanyaan, kritik, atau saran tentang KidneyCare?
                Jangan ragu untuk menghubungi kami. Kami senang mendengar
                cerita dan masukan dari kamu! 🌱
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">

                <a
                  href={`https://wa.me/${CONTACT_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#48a86c] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#368b57] sm:px-6"
                >
                  💬 Chat WhatsApp
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="rounded-full border border-[#bcdcbc] bg-white px-5 py-3 text-sm font-bold text-[#386c4c] transition hover:bg-[#eff8ef] sm:px-6"
                >
                  ✉️ Kirim Email
                </a>

              </div>
            </div>

            {/* CHARACTER */}
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-sm md:max-w-md">

              <div className="absolute inset-4 rotate-6 rounded-[2.5rem] bg-[#d8eed9]" />

              <div className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-br from-[#e8f8e9] to-[#fff4d7] p-3 shadow-lg sm:rounded-[2.5rem] sm:p-5">

                <div className="relative flex min-h-[230px] items-center justify-center sm:min-h-[320px] md:min-h-[350px]">

                  <Image
                    src="/images/contact-person.png"
                    alt="Karakter Contact Person KidneyCare"
                    width={380}
                    height={420}
                    priority
                    className="h-auto max-h-[270px] w-full object-contain sm:max-h-[340px] md:max-h-[370px]"
                  />

                </div>

                <div className="relative mx-auto -mt-1 w-fit max-w-full rounded-2xl bg-white/95 px-4 py-3 text-center shadow-sm sm:px-6">

                  <p className="text-sm font-extrabold text-[#39734e] sm:text-base">
                    Hello, KidneyCare Friends! 👋
                  </p>

                  <p className="mt-1 text-xs text-[#63816a]">
                    Ada yang bisa kami bantu?
                  </p>

                </div>
              </div>
            </div>
          </div>

          {/* CONTACT AND FORM */}
          <div className="mt-10 grid items-start gap-5 md:mt-14 md:grid-cols-2 md:gap-6">

            {/* CONTACT INFORMATION */}
            <div className="rounded-[1.7rem] border border-[#e1eee0] bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-7 md:p-8">

              <div className="flex items-center gap-2">
  <span className="text-2xl sm:text-3xl">🌼</span>

  <h2 className="text-xl font-extrabold text-[#326448] sm:text-2xl">
    Kenalan dengan Kami
  </h2>
</div>

              <p className="mt-2 text-sm leading-6 text-[#63806a]">
                Hubungi tim KidneyCare melalui informasi kontak berikut.
              </p>

              <div className="mt-5 space-y-3">

                <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#eff8ef] p-3 sm:gap-4 sm:p-4">

                  <span className="shrink-0 text-2xl">👩‍💻</span>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#66836c]">
                      Nama
                    </p>
                    <p className="break-words text-sm font-bold text-[#315b40] sm:text-base">
                      {CONTACT_NAME}
                    </p>
                  </div>

                </div>

                <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#edf6fc] p-3 sm:gap-4 sm:p-4">

                  <span className="shrink-0 text-2xl">💼</span>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#66809a]">
                      Bagian
                    </p>
                    <p className="text-sm font-bold text-[#315b40] sm:text-base">
                      {CONTACT_ROLE}
                    </p>
                  </div>

                </div>

                <a
                  href={`https://wa.me/${CONTACT_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#fff8e6] p-3 transition hover:bg-[#fff2ce] sm:gap-4 sm:p-4"
                >

                  <span className="shrink-0 text-2xl">📱</span>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#91733d]">
                      WhatsApp
                    </p>
                    <p className="break-all text-sm font-bold text-[#315b40] sm:text-base">
                      0858 3465 8508
                    </p>
                  </div>

                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#f5efff] p-3 transition hover:bg-[#eee3ff] sm:gap-4 sm:p-4"
                >

                  <span className="shrink-0 text-2xl">✉️</span>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#79639a]">
                      Email
                    </p>
                    <p className="break-all text-sm font-bold text-[#315b40] sm:text-base">
                      {CONTACT_EMAIL}
                    </p>
                  </div>

                </a>

              </div>
            </div>

            {/* FEEDBACK FORM */}
            <div className="rounded-[1.7rem] border border-[#e1eee0] bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-7 md:p-8">

              <div className="flex items-center gap-2">
  <span className="text-2xl sm:text-3xl">💌</span>

  <h2 className="text-xl font-extrabold text-[#326448] sm:text-2xl">
    Kritik & Saran
  </h2>
</div>

              <p className="mt-2 text-sm leading-6 text-[#63806a]">
                Bantu kami mengembangkan KidneyCare dengan menyampaikan
                pendapat dan pengalaman kamu.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">

                {/* NAMA */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#315b40]">
                    Nama{" "}
                    <span className="font-normal text-[#77917b]">
                      (opsional)
                    </span>
                  </label>

                  <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Masukkan nama kamu"
                    maxLength={100}
                    className="w-full rounded-xl border border-[#d9e9d8] bg-[#fbfefb] px-4 py-3 text-sm text-[#315b40] placeholder:text-[#829986] outline-none transition focus:border-[#72b77e] focus:ring-2 focus:ring-[#e0f2e1]"
                  />
                </div>

                {/* KATEGORI */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#315b40]">
                    Kategori
                  </label>

                  <select
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    className="w-full rounded-xl border border-[#d9e9d8] bg-[#fbfefb] px-4 py-3 text-sm text-[#315b40] outline-none transition focus:border-[#72b77e] focus:ring-2 focus:ring-[#e0f2e1]"
                  >
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                {/* PESAN */}
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#315b40]">
                    Pesan
                  </label>

                  <textarea
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    placeholder="Tuliskan kritik, saran, atau pertanyaan kamu di sini..."
                    rows={4}
                    maxLength={2000}
                    required
                    className="w-full resize-y rounded-xl border border-[#d9e9d8] bg-[#fbfefb] px-4 py-3 text-sm leading-6 text-[#315b40] placeholder:text-[#829986] outline-none transition focus:border-[#72b77e] focus:ring-2 focus:ring-[#e0f2e1]"
                  />

                  <p className="mt-1 text-right text-xs text-[#66836c]">
                    {pesan.length}/2000 karakter
                  </p>
                </div>

                {/* FEEDBACK */}
                {feedback && (
                  <div
                    role="status"
                    className={`rounded-xl p-3 text-sm font-semibold ${
                      feedback.type === "success"
                        ? "bg-[#e8f7e9] text-[#286b3e]"
                        : "bg-[#fff0ed] text-[#a33f32]"
                    }`}
                  >
                    {feedback.message}
                  </div>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-[#4caa70] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#378b59] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Mengirim..." : "Kirim Pesan 💚"}
                </button>

              </form>
            </div>
          </div>

          {/* CLOSING */}
          <div className="mt-8 rounded-[1.7rem] bg-[#e3f3e5] px-5 py-6 text-center sm:mt-10 sm:rounded-3xl sm:px-6 sm:py-7">

            <p className="text-base font-extrabold text-[#39734e] sm:text-lg">
              Terima kasih sudah menjadi bagian dari KidneyCare! 🌱
            </p>

            <p className="mt-2 text-sm leading-6 text-[#52715d]">
              Bersama, kita mulai langkah kecil untuk menjaga kesehatan ginjal.
            </p>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e0efdf] bg-white px-4 py-4 text-center text-xs text-[#66836c]">
         {new Date().getFullYear()} KidneyCare.
      </footer>

    </main>
  );
}
