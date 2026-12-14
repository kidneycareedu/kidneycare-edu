
"use client";

import Link from "next/link";
import { useState } from "react";

const cards = [
  {
    id: 1,
    emoji: "💧",
    title: "Minum air putih sesuai kebutuhan tubuh",
    type: "healthy",
    explanation:
      "Asupan cairan yang cukup membantu menjaga keseimbangan cairan tubuh. Kebutuhan air setiap orang dapat berbeda.",
  },
  {
    id: 2,
    emoji: "🍟",
    title: "Sering makan makanan tinggi garam",
    type: "risky",
    explanation:
      "Konsumsi garam berlebihan dapat meningkatkan tekanan darah. Hipertensi merupakan salah satu faktor risiko penyakit ginjal kronis.",
  },
  {
    id: 3,
    emoji: "🥦",
    title: "Mengonsumsi buah dan sayuran",
    type: "healthy",
    explanation:
      "Buah dan sayuran merupakan bagian dari pola makan bergizi seimbang yang mendukung kesehatan tubuh.",
  },
  {
    id: 4,
    emoji: "💊",
    title: "Minum obat pereda nyeri sembarangan",
    type: "risky",
    explanation:
      "Obat antinyeri tertentu, seperti OAINS, dapat memengaruhi fungsi ginjal jika digunakan secara tidak tepat atau berlebihan.",
  },
  {
    id: 5,
    emoji: "🏃",
    title: "Rutin melakukan aktivitas fisik",
    type: "healthy",
    explanation:
      "Aktivitas fisik secara teratur membantu menjaga berat badan dan tekanan darah yang sehat.",
  },
  {
    id: 6,
    emoji: "🥤",
    title: "Terlalu sering minum minuman manis",
    type: "risky",
    explanation:
      "Konsumsi minuman manis berlebihan dapat meningkatkan risiko obesitas dan diabetes tipe 2, yang berkaitan dengan risiko penyakit ginjal.",
  },
  {
    id: 7,
    emoji: "🍱",
    title: "Menerapkan pola makan bergizi seimbang",
    type: "healthy",
    explanation:
      "Pola makan bergizi seimbang membantu menjaga kesehatan tubuh, termasuk faktor-faktor yang memengaruhi kesehatan ginjal.",
  },
  {
    id: 8,
    emoji: "🚬",
    title: "Menggunakan rokok atau vape",
    type: "risky",
    explanation:
      "Rokok dan vape bukan pilihan yang aman. Zat berbahaya di dalamnya dapat berdampak pada kesehatan pembuluh darah dan tubuh.",
  },
  {
    id: 9,
    emoji: "😴",
    title: "Menjaga waktu tidur yang cukup",
    type: "healthy",
    explanation:
      "Tidur yang cukup merupakan bagian dari kebiasaan hidup sehat dan membantu menjaga kesehatan tubuh secara keseluruhan.",
  },
  {
    id: 10,
    emoji: "🧂",
    title: "Menambahkan garam berlebihan pada makanan",
    type: "risky",
    explanation:
      "Terlalu banyak natrium dapat meningkatkan tekanan darah. Menjaga asupan garam membantu mendukung kesehatan ginjal.",
  },
];

type Category = "healthy" | "risky";

export default function KidneySortPage() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [feedback, setFeedback] = useState<Category | null>(null);
  const [selected, setSelected] = useState(false);
  const [screen, setScreen] = useState<"intro" | "game" | "result">("intro");

  const current = cards[index];
  const correct = feedback === current?.type;
  const progress = (index / cards.length) * 100;

  const answer = (choice: Category) => {
    if (feedback || !current) return;

    setSelected(true);
    setFeedback(choice);

    if (choice === current.type) {
      setScore((value) => value + 1);
      setCombo((value) => {
        const next = value + 1;
        setBestCombo((best) => Math.max(best, next));
        return next;
      });
    } else {
      setLives((value) => Math.max(0, value - 1));
      setCombo(0);
    }
  };

  const next = () => {
    if (lives <= 0 || index === cards.length - 1) {
      setScreen("result");
      return;
    }

    setIndex((value) => value + 1);
    setFeedback(null);
    setSelected(false);
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setLives(3);
    setCombo(0);
    setBestCombo(0);
    setFeedback(null);
    setSelected(false);
    setScreen("game");
  };

  const getRank = () => {
    if (score >= 9) return "KIDNEY MASTER";
    if (score >= 7) return "KIDNEY HERO";
    if (score >= 5) return "KIDNEY GUARDIAN";
    return "KIDNEY EXPLORER";
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F2FBF5] px-4 py-6 text-[#294B3D] sm:px-7 sm:py-9">
      <div className="pointer-events-none absolute -left-20 top-32 h-64 w-64 rounded-full bg-[#D9F5E4] blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#DCEFFF] blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        <header className="mb-7 flex items-center justify-between gap-3">
          <Link
            href="/mini-games"
            className="rounded-full border-2 border-white bg-white px-4 py-3 text-sm font-black text-[#39835F] shadow-md transition hover:-translate-x-1"
          >
            ← Mini Games
          </Link>

          <div className="rounded-full border-2 border-white bg-white px-4 py-3 text-sm font-black text-[#E69B35] shadow-md">
            🏆 SAVE THE KIDNEY
          </div>
        </header>

        {screen === "intro" && (
          <section className="overflow-hidden rounded-[36px] border-4 border-white bg-gradient-to-br from-[#D9F8E5] via-[#E9F9EE] to-[#DDEFFF] p-7 text-center shadow-xl sm:p-12">
            <div className="mb-5 inline-block rounded-full bg-white px-5 py-2 text-xs font-black tracking-widest text-[#239567] shadow-sm">
              🎮 KIDNEYCARE GAME ZONE
            </div>

            <div className="relative mx-auto mb-5 flex h-40 w-40 items-center justify-center rounded-full bg-white/70 shadow-inner">
              <span className="animate-bounce text-8xl">🫘</span>
              <span className="absolute -right-1 top-2 text-3xl">✨</span>
              <span className="absolute -left-3 bottom-3 text-3xl">⭐</span>
            </div>

            <h1 className="text-4xl font-black leading-tight text-[#176B4C] sm:text-5xl">
              SAVE THE
              <br />
              KIDNEY!
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#587467] sm:text-base">
              Hai, aku Kiki! 🫘 Bantu aku memilah kebiasaan sehat dan berisiko
              agar kita bisa menjaga kesehatan ginjal bersama!
            </p>

            <div className="mx-auto mt-7 grid max-w-xl grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/80 p-3">
                <div className="text-2xl">🎴</div>
                <p className="mt-1 text-xs font-black text-[#438365]">
                  10 KARTU
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 p-3">
                <div className="text-2xl">❤️</div>
                <p className="mt-1 text-xs font-black text-[#438365]">
                  3 NYAWA
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 p-3">
                <div className="text-2xl">🔥</div>
                <p className="mt-1 text-xs font-black text-[#438365]">
                  COMBO
                </p>
              </div>
            </div>

            <div className="mx-auto mt-7 max-w-xl rounded-2xl border-2 border-white bg-white/70 p-4 text-left">
              <p className="font-black text-[#287651]">
                📌 CARA BERMAIN
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#607A6D]">
                Pilih kartu kebiasaan, lalu masukkan ke Healthy Zone atau Risky
                Zone. Kamu bisa menyeret kartu atau mengetuk kartu dan
                memilih zona yang sesuai. Hati-hati, kamu hanya punya 3 nyawa!
              </p>
            </div>

            <button
              onClick={() => setScreen("game")}
              className="mt-8 rounded-full bg-gradient-to-r from-[#24AD72] to-[#16875B] px-10 py-4 text-lg font-black text-white shadow-[0_7px_0_#126D49] transition hover:-translate-y-1 hover:shadow-[0_10px_0_#126D49] active:translate-y-1 active:shadow-none"
            >
              LET'S PLAY! 🚀
            </button>
          </section>
        )}

        {screen === "game" && current && (
          <>
            <section className="mb-5 rounded-[28px] border-4 border-white bg-white p-5 shadow-lg sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-black tracking-widest text-[#8AA095]">
                    LEVEL 01
                  </p>
                  <h1 className="mt-1 text-2xl font-black text-[#176B4C]">
                    Kidney Sort Challenge
                  </h1>
                </div>

                <div className="rounded-2xl bg-[#FFF4DB] px-4 py-3 text-sm font-black text-[#B27A17]">
                  ⭐ {score * 100} PTS
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs font-black text-[#82978A]">
                  CARD {index + 1} / {cards.length}
                </span>
                <div className="flex gap-1 text-xl">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <span key={i} className={i < lives ? "" : "grayscale opacity-20"}>
                      ❤️
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#EAF3ED]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#45C88B] to-[#A4E6B8] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </section>

            <section className="mb-5 grid gap-4 sm:grid-cols-[180px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-[28px] border-4 border-white bg-gradient-to-br from-[#D9F7E5] to-[#E8F5FF] p-4 text-center shadow-md">
                <div className="animate-bounce text-7xl">🫘</div>
                <p className="mt-2 font-black text-[#287651]">Kiki</p>
                <p className="mt-1 text-xs font-bold text-[#648476]">
                  {feedback
                    ? correct
                      ? "Yeay! Hebat sekali! 🎉"
                      : "Ups! Yuk belajar lagi! 💚"
                    : "Ayo, bantu aku!"}
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-[28px] border-4 border-white bg-white p-5 shadow-md sm:p-7">
                <p className="text-xs font-black tracking-widest text-[#A0B0A6]">
                  🧐 WHAT'S YOUR CHOICE?
                </p>
                <h2 className="mt-3 text-xl font-black leading-relaxed text-[#315D48] sm:text-2xl">
                  Kebiasaan ini termasuk...
                </h2>
                <p className="mt-2 text-sm text-[#82968B]">
                  Pilah kartu ke zona yang tepat!
                </p>

                {combo >= 2 && (
                  <div className="mt-3 inline-flex w-fit animate-pulse rounded-full bg-[#FFF0CE] px-4 py-2 text-sm font-black text-[#B47A18]">
                    🔥 {combo}x COMBO STREAK!
                  </div>
                )}
              </div>
            </section>

            <section className="mb-5 rounded-[32px] border-4 border-white bg-gradient-to-br from-[#FFF5DF] to-[#FFE9D6] p-5 shadow-lg sm:p-8">
              <p className="mb-4 text-center text-xs font-black tracking-widest text-[#B68B4A]">
                ✨ SORT THIS HABIT ✨
              </p>

              <div
                draggable={!feedback}
                onDragStart={(event) =>
                  event.dataTransfer.setData("text/plain", "habit")
                }
                className={`mx-auto max-w-xl cursor-grab rounded-[25px] border-4 border-white bg-white p-6 text-center shadow-[0_8px_0_#EBD8B8] transition hover:-translate-y-1 active:cursor-grabbing ${
                  feedback ? "cursor-default" : "animate-[pulse_2.5s_ease-in-out_infinite]"
                }`}
                onClick={() => setSelected(true)}
              >
                <div className="mb-3 text-6xl">{current.emoji}</div>
                <h3 className="text-xl font-black leading-relaxed text-[#75552B] sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-xs font-bold text-[#B59B78]">
                  {feedback
                    ? "Kartu sudah dipilah!"
                    : "👆 Ketuk atau seret kartu ini"}
                </p>
              </div>

              {selected && !feedback && (
                <p className="mt-4 text-center text-sm font-black text-[#A77937]">
                  Sekarang pilih zona yang tepat di bawah! 👇
                </p>
              )}
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              <button
                disabled={!!feedback}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  answer("healthy");
                }}
                onClick={() => answer("healthy")}
                className="group rounded-[28px] border-4 border-white bg-gradient-to-br from-[#D5F6E1] to-[#BDEDD0] p-6 text-center shadow-[0_7px_0_#9ED7B5] transition hover:-translate-y-1 hover:shadow-[0_10px_0_#9ED7B5] disabled:cursor-default"
              >
                <div className="text-5xl transition group-hover:scale-125">
                  🌱
                </div>
                <h3 className="mt-3 text-xl font-black text-[#176B4C]">
                  HEALTHY ZONE
                </h3>
                <p className="mt-1 text-xs font-bold text-[#438365]">
                  Kebiasaan Sehat
                </p>
              </button>

              <button
                disabled={!!feedback}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  answer("risky");
                }}
                onClick={() => answer("risky")}
                className="group rounded-[28px] border-4 border-white bg-gradient-to-br from-[#FFE7CC] to-[#FFD7B8] p-6 text-center shadow-[0_7px_0_#EFC29E] transition hover:-translate-y-1 hover:shadow-[0_10px_0_#EFC29E] disabled:cursor-default"
              >
                <div className="text-5xl transition group-hover:scale-125">
                  ⚠️
                </div>
                <h3 className="mt-3 text-xl font-black text-[#A85A27]">
                  RISKY ZONE
                </h3>
                <p className="mt-1 text-xs font-bold text-[#B87950]">
                  Kebiasaan Berisiko
                </p>
              </button>
            </section>

            {feedback && (
              <section
                className={`mt-6 animate-[pulse_0.5s_ease-in-out_1] rounded-[28px] border-4 border-white p-6 shadow-lg ${
                  correct ? "bg-[#DDF8E7]" : "bg-[#FFF0E7]"
                }`}
              >
                <div className="text-3xl">
                  {correct ? "🎉✨" : "💡🫘"}
                </div>
                <h3
                  className={`mt-2 text-xl font-black ${
                    correct ? "text-[#16845A]" : "text-[#B65A32]"
                  }`}
                >
                  {correct ? "AMAZING! Jawaban Benar!" : "Oops! Belum Tepat!"}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#5C7467]">
                  {current.explanation}
                </p>

                <p className="mt-3 text-xs font-black text-[#638675]">
                  JAWABAN:{" "}
                  {current.type === "healthy"
                    ? "🌱 HEALTHY ZONE"
                    : "⚠️ RISKY ZONE"}
                </p>

                <button
                  onClick={next}
                  className="mt-5 w-full rounded-full bg-[#239B69] px-6 py-4 font-black text-white shadow-[0_5px_0_#126D49] transition hover:-translate-y-1 active:translate-y-1 active:shadow-none"
                >
                  {lives <= 0 || index === cards.length - 1
                    ? "LIHAT HASIL AKHIR 🏆"
                    : "NEXT CARD →"}
                </button>
              </section>
            )}

            <div className="mt-6 flex justify-center">
              <div className="rounded-full border-2 border-white bg-white/80 px-5 py-3 text-xs font-black text-[#789184] shadow-sm">
                🔥 BEST COMBO: {bestCombo}x
              </div>
            </div>
          </>
        )}

        {screen === "result" && (
          <section className="overflow-hidden rounded-[36px] border-4 border-white bg-gradient-to-br from-[#DDF8E7] via-[#F2FFF5] to-[#E0F0FF] p-7 text-center shadow-xl sm:p-12">
            <div className="animate-bounce text-8xl">
              {score >= 8 ? "🏆" : score >= 5 ? "🥇" : "🌟"}
            </div>

            <p className="mt-5 text-xs font-black tracking-widest text-[#579274]">
              YOUR MISSION IS COMPLETE!
            </p>

            <h1 className="mt-3 text-3xl font-black text-[#176B4C] sm:text-4xl">
              {getRank()}!
            </h1>

            <p className="mt-3 text-sm text-[#648476]">
              {lives === 0
                ? "Nyawamu habis, tetapi kamu sudah belajar banyak hal tentang kesehatan ginjal!"
                : "Kamu berhasil menyelesaikan tantangan bersama Kiki!"}
            </p>

            <div className="mx-auto mt-8 grid max-w-lg grid-cols-2 gap-3">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-xs font-black text-[#8AA095]">YOUR SCORE</p>
                <p className="mt-2 text-4xl font-black text-[#239B69]">
                  {score * 100}
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-xs font-black text-[#8AA095]">
                  CORRECT ANSWERS
                </p>
                <p className="mt-2 text-4xl font-black text-[#239B69]">
                  {score}/{cards.length}
                </p>
              </div>
            </div>

            <div className="mx-auto mt-4 max-w-lg rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-xs font-black text-[#8AA095]">BEST COMBO</p>
              <p className="mt-2 text-3xl font-black text-[#E9A13C]">
                🔥 {bestCombo}x
              </p>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={restart}
                className="rounded-full bg-[#239B69] px-8 py-4 font-black text-white shadow-[0_5px_0_#126D49] transition hover:-translate-y-1"
              >
                🔄 PLAY AGAIN
              </button>
              <Link
                href="/mini-games"
                className="rounded-full bg-white px-8 py-4 font-black text-[#347657] shadow-md transition hover:-translate-y-1"
              >
                ← MINI GAMES
              </Link>
            </div>
          </section>
        )}

        <footer className="mt-9 pb-5 text-center text-xs font-semibold text-[#82908B]">
          © KidneyCare — Happy kidneys, happy life! 💚
        </footer>
      </div>
    </main>
  );
}
