
"use client";

import Image from "next/image";
import Link from "next/link";

const games = [
  {
    id: 1,
    nama: "Kidney Detective",
    subtitle: "The Mystery Mission",
    deskripsi:
      "Jadilah detektif! Temukan petunjuk tersembunyi dan pecahkan misteri kebiasaan yang memengaruhi kesehatan ginjal.",
    emoji: "🕵️",
    decoration: ["🔍", "📋", "🧩"],
    label: "INVESTIGATION GAME",
    warna: "from-[#FFF4D9] to-[#FFE8BB]",
    accent: "#D99A38",
    text: "#8B632C",
    tombol: "bg-[#E6A53F] hover:bg-[#CF8C2D]",
    href: "/mini-games/kidney-detective",
  },
  {
    id: 2,
    nama: "Kidney Adventure",
    subtitle: "The Great Adventure",
    deskripsi:
      "Mulai petualangan seru! Jelajahi dunia penuh tantangan, kumpulkan buah, dan capai tujuan petualanganmu.",
    emoji: "🏰",
    decoration: ["🍎", "🌳", "⭐"],
    label: "ADVENTURE GAME",
    warna: "from-[#DDF4FF] to-[#DDF5E9]",
    accent: "#4AADD0",
    text: "#347B91",
    tombol: "bg-[#43A9D5] hover:bg-[#288DBB]",
    href: "/mini-games/kidney-adventure",
  },
];

export default function MiniGamesPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F7FCF8]">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-24 top-44 h-64 w-64 rounded-full bg-[#DDF5E6]/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-[500px] h-72 w-72 rounded-full bg-[#E1F3FF]/70 blur-3xl" />

      {/* HEADER */}
      <header className="relative z-20 border-b border-[#E6F2E9] bg-white/95 px-4 py-3 shadow-sm sm:px-8 sm:py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src="/images/logo-kidneycare.png"
              alt="Logo KidneyCare"
              width={45}
              height={45}
              className="h-9 w-9 object-contain sm:h-11 sm:w-11"
            />
            <span className="text-lg font-extrabold text-[#27865A] sm:text-xl">
              KidneyCare
            </span>
          </Link>

          <Link
            href="/dashboard-responden"
            className="rounded-full border border-[#D9EEDF] bg-[#E8F7ED] px-3 py-2 text-[11px] font-bold text-[#27865A] transition hover:bg-[#D5F0DF] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            ← <span className="hidden sm:inline">Kembali ke </span>Dashboard
          </Link>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-9 sm:px-8 sm:pb-16 sm:pt-14">

        {/* HERO */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9EEDF] bg-white px-4 py-2 shadow-sm">
            <span>🎮</span>
            <span className="text-[10px] font-extrabold tracking-[0.15em] text-[#27865A] sm:text-xs">
              KIDNEYCARE MINI GAMES
            </span>
            <span>✨</span>
          </div>

          <h1 className="mt-5 text-[32px] font-black leading-tight tracking-tight text-[#246B4B] sm:text-5xl md:text-6xl">
            Let's Play
            <span className="text-[#62B77D]"> & Learn!</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#71877A] sm:text-base">
            Pilih permainan favoritmu dan mulai keseruan belajar
            menjaga kesehatan ginjal bersama KidneyCare!
          </p>

          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-[#75C68B]" />
            <span className="h-1.5 w-3 rounded-full bg-[#F4C66B]" />
            <span className="h-1.5 w-3 rounded-full bg-[#83C9E8]" />
          </div>
        </div>

        {/* GAME CARDS */}
        <div className="mx-auto mt-9 grid max-w-5xl grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:gap-9">

          {games.map((game) => (
            <article
              key={game.id}
              className={`group relative flex flex-col overflow-hidden rounded-[30px] border-[3px] border-white bg-gradient-to-br ${game.warna} p-4 shadow-[0_12px_35px_rgba(55,105,75,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(55,105,75,0.16)] sm:rounded-[36px] sm:p-6`}
            >

              {/* DECORATIONS */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/40" />
              <div className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-white/30" />

              {/* CARD LABEL */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className="rounded-full bg-white/80 px-3 py-2 text-[9px] font-black tracking-wider sm:text-[10px]"
                  style={{ color: game.text }}
                >
                  {game.label}
                </span>

                <span className="rounded-full bg-white/70 px-3 py-1.5 text-[10px] font-extrabold text-[#78917D]">
                  GAME {game.id}
                </span>
              </div>

              {/* ILLUSTRATION AREA */}
              <div className="relative z-10 mt-4 flex h-44 items-center justify-center overflow-hidden rounded-[25px] border border-white/70 bg-white/45 sm:h-52 sm:rounded-[28px]">

                <div className="absolute left-[12%] top-[18%] text-2xl opacity-80 sm:text-3xl">
                  {game.decoration[0]}
                </div>

                <div className="absolute right-[13%] top-[16%] text-2xl opacity-80 sm:text-3xl">
                  {game.decoration[1]}
                </div>

                <div className="absolute bottom-[13%] left-[22%] text-xl opacity-80 sm:text-2xl">
                  {game.decoration[2]}
                </div>

                <div className="absolute bottom-[-35px] right-[-15px] h-28 w-28 rounded-full bg-white/50" />

                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-[5px] border-white bg-white/80 text-7xl shadow-lg transition duration-300 group-hover:scale-110 sm:h-36 sm:w-36 sm:text-8xl">
                  {game.emoji}
                </div>
              </div>

              {/* CARD CONTENT */}
              <div className="relative z-10 mt-5 flex flex-1 flex-col">

                <p
                  className="text-[10px] font-extrabold uppercase tracking-widest"
                  style={{ color: game.text }}
                >
                  {game.subtitle}
                </p>

                <h2 className="mt-1 text-[23px] font-black leading-tight text-[#315D45] sm:text-[27px]">
                  {game.nama}
                </h2>

                <p className="mt-3 min-h-[66px] text-[13px] leading-relaxed text-[#627B6B] sm:text-sm">
                  {game.deskripsi}
                </p>

                {/* BUTTON */}
                <Link
                  href={game.href}
                  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full ${game.tombol} px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] sm:py-4`}
                >
                  <span>Mulai Bermain</span>
                  <span className="text-lg">→</span>
                </Link>

              </div>
            </article>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-white bg-white/80 px-5 py-5 text-center shadow-sm sm:mt-14 sm:px-8">
          <div className="text-2xl">🌟 🫘 🌟</div>
          <p className="mt-2 text-sm font-extrabold text-[#477B58] sm:text-base">
            Belajar kesehatan ginjal jadi lebih menyenangkan!
          </p>
          <p className="mt-1 text-xs text-[#8A9B8D]">
            Bermain, belajar, dan kenali cara menjaga ginjal sejak dini.
          </p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-[#E6F2E9] bg-white/70 px-4 py-5 text-center">
        <p className="text-[11px] text-[#82908B] sm:text-xs">
          KidneyCare — Happy kidneys, happy life! 💚
        </p>
      </footer>

    </main>
  );
}
