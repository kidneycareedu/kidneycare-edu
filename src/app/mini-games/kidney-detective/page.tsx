
"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Mode =
  | "classify"
  | "multi"
  | "match"
  | "sequence"
  | "find"
  | "drink"
  | "steps"
  | "symptom";

type Challenge = {
  id: number;
  title: string;
  room: string;
  object: string;
  emoji: string;
  story: string;
  instruction: string;
  mode: Mode;
  items?: { emoji: string; name: string; answer?: string | boolean }[];
  pairs?: { left: string; right: string }[];
  sequence?: string[];
  explanation: string;
};

const challenges: Challenge[] = [
  {
    id: 1,
    title: "Catatan Pemeriksaan",
    room: "Ruang Keluarga",
    object: "Berkas kesehatan",
    emoji: "📋",
        story:
      "Detektif menemukan catatan kesehatan Raka. Beberapa hasil pemeriksaannya belum diketahui. Bantulah Detektif menemukan pemeriksaan yang dapat digunakan untuk mengetahui kondisi kesehatan dan fungsi ginjal Raka!",
    instruction:
      "Raka akan menjalani pemeriksaan kesehatan. Pilih pemeriksaan yang dapat membantu memantau kesehatan tubuh dan ginjalnya!",
    mode: "multi",
    items: [
      { emoji: "🩺", name: "Pemeriksaan Tekanan Darah" },
      { emoji: "🩸", name: "Pemeriksaan Gula Darah" },
      { emoji: "🧪", name: "Pemeriksaan Fungsi Ginjal" },
      { emoji: "👁️", name: "Pemeriksaan Ketajaman Penglihatan" },
    ],
    explanation:
      "Pemeriksaan tekanan darah, kadar gula darah, dan fungsi ginjal dapat membantu mendeteksi gangguan kesehatan lebih awal.",
  },
    {
    id: 2,
    title: "Papan Kebiasaan Raka",
    room: "Ruang Keluarga",
    object: "Papan kebiasaan",
    emoji: "🧩",
    story:
      "Di papan tertempel beberapa kebiasaan Raka. Detektif harus mencocokkan kebiasaan yang baik untuk kesehatan ginjal dengan manfaatnya.",
    instruction:
      "Pasangkan setiap kebiasaan dengan manfaat yang tepat.",
    mode: "match",
    pairs: [
  {
    left: "🥗 Makan makanan bergizi seimbang",
    right: "🩺 Membantu menjaga tekanan darah dan gula darah",
  },
  {
    left: "🏃 Aktif bergerak dan berolahraga",
    right: "⚖️ Membantu menjaga berat badan tetap sehat",
  },
  {
    left: "🩺 Melakukan pemeriksaan kesehatan",
    right: "🔎 Membantu mengetahui kondisi kesehatan sejak dini",
  },
],
    explanation:
      "Pola makan bergizi seimbang, aktivitas fisik, dan pemeriksaan kesehatan membantu menjaga kesehatan tubuh serta mengendalikan faktor risiko penyakit ginjal.",
  },
  {
    id: 3,
    title: "Lemari Makanan",
    room: "Dapur",
    object: "Lemari makanan",
    emoji: "🍎",
    story:
      "Di dapur, detektif menemukan berbagai bahan makanan. Raka perlu memperbaiki pilihan makanannya.",
    instruction:
      "Lihat gambar makanan, lalu pilih apakah termasuk Healthy atau Risky.",
    mode: "classify",
    items: [
      { emoji: "🍎", name: "Apel", answer: "healthy" },
      { emoji: "🐟", name: "Ikan", answer: "healthy" },
      { emoji: "🧂", name: "Makanan tinggi garam", answer: "risky" },
      { emoji: "🥬", name: "Sayuran", answer: "healthy" },
      { emoji: "🍟", name: "Makanan cepat saji berlebihan", answer: "risky" },
    ],
    explanation:
      "Buah, sayuran, dan sumber protein seperti ikan dapat menjadi bagian dari pola makan sehat. Makanan tinggi garam sebaiknya dibatasi.",
  },
    {
    id: 4,
    title: "Kulkas Minuman",
    room: "Dapur",
    object: "Kulkas",
    emoji: "🥤",
    story:
      "Detektif membuka kulkas dan menemukan berbagai minuman yang biasa dikonsumsi Raka. Bantulah Detektif memilih minuman terbaik untuk memenuhi kebutuhan cairan tubuh dan menjaga kesehatan ginjal!",
    instruction:
      "Pilih minuman yang paling baik untuk dikonsumsi sehari-hari dalam memenuhi kebutuhan cairan tubuh.",
    mode: "drink",
    items: [
      { emoji: "💧", name: "Air putih", answer: "healthy" },
      { emoji: "🧋", name: "Es boba", answer: "risky" },
      { emoji: "🧊", name: "Es teh manis", answer: "risky" },
      { emoji: "☕", name: "Coffee latte", answer: "risky" },
    ],
    explanation:
      "Air putih menjadi pilihan utama untuk memenuhi kebutuhan cairan tubuh. Es boba, es teh manis, dan coffee latte dapat mengandung gula tambahan. Konsumsi minuman dengan tambahan gula sebaiknya dibatasi.",
  },
 {
  id: 5,
  title: "Misi Aktivitas Raka",
  room: "Kamar Raka",
  object: "Catatan aktivitas",
  emoji: "🏃",
  story:
    "Detektif menemukan catatan aktivitas Raka selama beberapa hari. Dari catatan itu, Detektif harus mencari tahu kegiatan yang membuat Raka aktif bergerak untuk menjaga kesehatannya.",
  instruction:
    "Perhatikan kegiatan Raka berikut. Pilih semua kegiatan yang termasuk aktivitas fisik!",
  mode: "multi",
  items: [
    { emoji: "🚶", name: "Berjalan kaki ke sekolah", answer: true },
    { emoji: "🚴", name: "Bersepeda di sekitar rumah", answer: true },
    { emoji: "🏸", name: "Bermain bulu tangkis bersama teman", answer: true },
    { emoji: "📚", name: "Membaca buku sambil duduk", answer: false },
  ],
  explanation:
    "Aktivitas fisik seperti berjalan kaki, bersepeda, dan bermain bulu tangkis membantu menjaga kebugaran tubuh. Melakukannya secara rutin juga membantu menjaga berat badan serta mengurangi risiko hipertensi dan diabetes yang dapat memengaruhi kesehatan ginjal.",
},
  {
    id: 6,
    title: "Temuan di Teras",
    room: "Teras Rumah",
    object: "Barang mencurigakan",
    emoji: "🚭",
    story:
      "Di teras, detektif menemukan beberapa benda. Ada benda yang dapat membahayakan kesehatan ginjal jika digunakan.",
    instruction:
      "Temukan dan ketuk semua benda yang harus dihindari.",
    mode: "find",
    items: [
      { emoji: "🚬", name: "Rokok", answer: "risky" },
      { emoji: "💨", name: "Vape", answer: "risky" },
      { emoji: "🍊", name: "Buah jeruk", answer: "healthy" },
      { emoji: "⚽", name: "Bola olahraga", answer: "healthy" },
    ],
    explanation:
      "Rokok dan vape mengandung zat yang dapat merusak pembuluh darah, termasuk pembuluh darah ginjal. Keduanya perlu dihindari.",
  },
  
{
  id: 7,
  title: "Detektif Pilih Obat",
  room: "Kamar Raka",
  object: "Kotak obat",
  emoji: "💊",
  story:
    "Detektif menemukan catatan penggunaan obat milik Raka. Ternyata, ada beberapa kebiasaan yang perlu diperiksa agar tidak membahayakan kesehatan ginjal.",
  instruction:
    "Pilih semua tindakan yang aman saat menggunakan obat!",
  mode: "multi",
  items: [
    {
      emoji: "📖",
      name: "Membaca aturan pakai sebelum mengonsumsi obat",
      answer: true,
    },
    {
      emoji: "⚖️",
      name: "Menggunakan obat sesuai dosis yang dianjurkan",
      answer: true,
    },
    {
      emoji: "💊",
      name: "Mengonsumsi obat pereda nyeri berulang kali tanpa memperhatikan aturan",
      answer: false,
    },
    {
      emoji: "👩‍⚕️",
      name: "Berkonsultasi dengan tenaga kesehatan jika ragu menggunakan obat",
      answer: true,
    },
    {
      emoji: "🙅",
      name: "Menggunakan obat milik teman karena memiliki keluhan yang sama",
      answer: false,
    },
  ],
  explanation:
    "Penggunaan obat harus mengikuti aturan pakai dan dosis yang dianjurkan. Penggunaan obat pereda nyeri secara berlebihan atau tanpa memperhatikan aturan dapat meningkatkan risiko gangguan ginjal. Jika ragu, konsultasikan dengan tenaga kesehatan.",
},
  {
    id: 8,
    title: "Laporan Gejala",
    room: "Ruang Keluarga",
    object: "Buku catatan Raka",
    emoji: "🔍",
    story:
      "Di akhir penyelidikan, detektif menemukan catatan keluhan yang dialami Raka. Kenali tanda-tanda yang perlu diperhatikan.",
    instruction:
      "Ketuk semua gejala yang dapat berkaitan dengan gangguan ginjal.",
    mode: "symptom",
    items: [
      { emoji: "🫧", name: "Urine berbusa menetap", answer: "healthy" },
      { emoji: "🦶", name: "Bengkak pada kaki atau pergelangan kaki", answer: "healthy" },
      { emoji: "😴", name: "Mudah lelah dan lemas", answer: "healthy" },
      { emoji: "😊", name: "Merasa segar setelah istirahat", answer: "risky" },
    ],
    explanation:
      "Urine berbusa menetap, pembengkakan, dan mudah lelah dapat menjadi tanda gangguan ginjal. Gejala tersebut tidak selalu berarti penyakit ginjal, sehingga perlu pemeriksaan tenaga kesehatan.",
  },
];

const roomObjects = [
  { id: 1, emoji: "📋", name: "Berkas kesehatan", room: "Ruang Keluarga" },
  { id: 2, emoji: "🧩", name: "Papan kebiasaan", room: "Ruang Keluarga" },
  { id: 3, emoji: "🍎", name: "Lemari makanan", room: "Dapur" },
  { id: 4, emoji: "🥤", name: "Kulkas", room: "Dapur" },
  { id: 5, emoji: "🏃", name: "Kalender aktivitas", room: "Kamar Raka" },
  { id: 6, emoji: "🚭", name: "Barang mencurigakan", room: "Teras Rumah" },
  { id: 7, emoji: "💊", name: "Kotak obat", room: "Kamar Raka" },
  { id: 8, emoji: "🔍", name: "Buku catatan Raka", room: "Ruang Keluarga" },
];

export default function KidneyDetective() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const [completed, setCompleted] = useState<number[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [classIndex, setClassIndex] = useState(0);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [leftPick, setLeftPick] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const attemptIdRef = useRef<string | null>(null);
  const savedRef = useRef(false);

  const challenge = current !== null ? challenges[current] : null;
  const total = completed.length;
  async function simpanHasil(totalPoin: number) {
  if (savedRef.current) return;

  savedRef.current = true;

  try {
    const sessionId = sessionStorage.getItem("kidneycare_session_id");
    const { data: { session } } = await supabase.auth.getSession();

    if (!sessionId || !session) {
      throw new Error("Sesi login tidak ditemukan.");
    }

    if (!attemptIdRef.current) {
      attemptIdRef.current = crypto.randomUUID();
    }

    const response = await fetch("/api/riwayat-mini-games", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        session_id: sessionId,
        attempt_id: attemptIdRef.current,
        game_slug: "kidney-detective",
        score: totalPoin,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Gagal menyimpan hasil permainan.");
    }
  } catch (error) {
    savedRef.current = false;
    console.error("Gagal menyimpan hasil Kidney Detective:", error);
  }
}

  function openChallenge(index: number) {
    if (completed.includes(index)) return;
    setCurrent(index);
    setSelected([]);
    setClassIndex(0);
    setPairs({});
    setLeftPick(null);
    setFeedback("");
    setOrder([...(challenges[index].sequence || [])]);
  }

  function toggle(name: string) {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  }

  function checkMulti() {
  if (!challenge?.items) return;

  const hasBooleanAnswer = challenge.items.some(
    (item) => typeof item.answer === "boolean"
  );

  const correct = hasBooleanAnswer
    ? challenge.items
        .filter((item) => item.answer === true)
        .map((item) => item.name)
    : [
        "Pemeriksaan Tekanan Darah",
        "Pemeriksaan Gula Darah",
        "Pemeriksaan Fungsi Ginjal",
      ];

  const answer =
    selected.length === correct.length &&
    correct.every((name) => selected.includes(name));

  if (answer) success();
  else setFeedback("Belum tepat. Periksa kembali pilihanmu, ya!");
}

  function success() {
  if (current === null || completed.includes(current)) return;

  const nextCompleted = [...completed, current];
  const nextScore = score + 100;

  setScore(nextScore);
  setCompleted(nextCompleted);

  if (nextCompleted.length === 8) {
    setFinished(true);
    void simpanHasil(nextScore);
  }

  setFeedback("Hebat! Petunjuk berhasil ditemukan.");
}

  function classifyAnswer(answer: string) {
    if (!challenge?.items) return;
    const item = challenge.items[classIndex];
    if (item.answer === answer) {
      if (classIndex + 1 >= challenge.items.length) {
        success();
      } else {
        setClassIndex((i) => i + 1);
        setFeedback("Benar! Lanjutkan ke gambar berikutnya.");
      }
    } else {
      setFeedback("Coba lagi, detektif! Perhatikan gambar dan petunjuknya.");
    }
  }

  function checkFind() {
    if (!challenge?.items) return;
    const correct = challenge.items
      .filter((item) => item.answer === "risky")
      .map((item) => item.name);
    if (
      selected.length === correct.length &&
      correct.every((name) => selected.includes(name))
    ) success();
    else setFeedback("Masih ada benda yang terlewat atau salah dipilih.");
  }

  function checkPairs() {
    if (!challenge?.pairs) return;
    const correct = challenge.pairs.every(
      (pair) => pairs[pair.left] === pair.right
    );
    if (correct && Object.keys(pairs).length === challenge.pairs.length)
      success();
    else setFeedback("Pasangan belum semuanya tepat. Coba periksa lagi.");
  }

  function checkSequence() {
    if (!challenge?.sequence) return;
    if (order.every((item, i) => item === challenge.sequence![i]))
      success();
    else setFeedback("Urutannya belum tepat. Coba susun kembali!");
  }

  function moveOrder(index: number, direction: number) {
    const next = [...order];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
  }

  function closeChallenge() {
    if (feedback.startsWith("Hebat!")) {
      setCurrent(null);
    } else {
      setCurrent(null);
    }
    setFeedback("");
  }

  function resetGame() {
    attemptIdRef.current = null;
    savedRef.current = false;

    setStarted(false);
    setCurrent(null);
    setCompleted([]);
    setSelected([]);
    setScore(0);
    setFinished(false);
    setFeedback("");
  }

  return (
    <main className="min-h-screen bg-[#FFF8E9] text-[#354536]">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/mini-games"
            className="rounded-full border-2 border-[#DDE8D1] bg-white px-4 py-2 text-sm font-bold shadow-sm hover:bg-[#F0F7E9]"
          >
            ← Kembali ke Mini Games
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🫘</span>
            <span className="text-xl font-black text-[#47764D]">KidneyCare</span>
          </div>
        </header>

        {!started ? (
          <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center rounded-[2rem] border-4 border-white bg-gradient-to-br from-[#E6F4D9] via-[#FFF4D7] to-[#E2F2F7] px-5 py-10 text-center shadow-xl">
            <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-white text-6xl shadow-lg">
              🕵️
            </div>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-black text-[#6A8C57]">
              MISSION: KIDNEY DETECTIVE
            </span>
            <h1 className="mt-5 text-4xl font-black leading-tight text-[#426D49] sm:text-5xl">
              Misteri Rumah Raka
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#66745F] sm:text-lg">
              Ada sesuatu yang perlu diselidiki di rumah Raka! Temukan delapan
              petunjuk, periksa benda-benda mencurigakan, dan bantu Raka
              mengenali kebiasaan yang baik untuk kesehatan ginjal.
            </p>
            <div className="my-7 grid w-full max-w-md grid-cols-2 gap-3 text-sm font-bold">
              <div className="rounded-2xl bg-white p-4 shadow-sm">🔎 8 Petunjuk</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm">🏆 Kumpulkan Bukti</div>
            </div>
            <button
              onClick={() => setStarted(true)}
              className="rounded-full bg-[#6E9B5D] px-10 py-4 text-lg font-black text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#527F49]"
            >
              MULAI PENYELIDIKAN →
            </button>
          </section>
        ) : finished ? (
          <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center rounded-[2rem] border-4 border-white bg-gradient-to-br from-[#E6F4D9] to-[#FFF2D1] px-5 py-10 text-center shadow-xl">
            <div className="text-7xl">🏆</div>
            <h1 className="mt-5 text-3xl font-black text-[#47764D] sm:text-4xl">
              Kasus Berhasil Dipecahkan!
            </h1>
            <p className="mt-4 max-w-lg leading-relaxed text-[#64715D]">
              Hebat! Kamu berhasil menemukan seluruh petunjuk di rumah Raka.
              Sekarang kamu tahu berbagai kebiasaan yang dapat membantu menjaga
              kesehatan ginjal.
            </p>
            <div className="my-6 rounded-2xl bg-white px-8 py-5 shadow">
              <p className="text-sm font-bold text-gray-500">TOTAL POIN</p>
              <p className="text-4xl font-black text-[#6D995A]">{score}</p>
              <p className="mt-1 text-sm font-bold text-[#78936A]">8 / 8 Petunjuk</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={resetGame}
                className="rounded-full bg-[#6E9B5D] px-7 py-3 font-black text-white"
              >
                Main Lagi
              </button>
              <Link
                href="/mini-games"
                className="rounded-full border-2 border-[#6E9B5D] bg-white px-7 py-3 font-black text-[#527F49]"
              >
                Kembali ke Games
              </Link>
            </div>
          </section>
        ) : (
          <>
            <section className="mb-5 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-[#93A77D]">
                    Misi Detektif
                  </p>
                  <h1 className="text-2xl font-black text-[#47764D] sm:text-3xl">
                    Misteri Rumah Raka 🔎
                  </h1>
                </div>
                <div className="rounded-2xl bg-[#FFF1C9] px-4 py-2 text-center">
                  <p className="text-xs font-bold text-[#987A39]">SKOR</p>
                  <p className="text-xl font-black text-[#8A6B2C]">{score}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-bold text-[#829078]">
                <span>Petunjuk ditemukan</span>
                <span>{total} dari 8</span>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#EDF1E8]">
                <div
                  className="h-full rounded-full bg-[#83B66D] transition-all"
                  style={{ width: `${(total / 8) * 100}%` }}
                />
              </div>
            </section>

            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.55fr_0.85fr]">
              <section className="overflow-hidden rounded-[2rem] border-4 border-white bg-[#EBD9B8] shadow-lg">
                <div className="flex items-center justify-between bg-[#A9C58C] px-4 py-3">
                  <span className="font-black text-[#365B3D]">🏡 RUMAH RAKA</span>
                  <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-[#57744A]">
                    Area Penyelidikan
                  </span>
                </div>

                <div className="relative min-h-[300px] overflow-hidden bg-gradient-to-b from-[#F8EBCF] to-[#E5D3AD] p-4 sm:min-h-[380px] sm:p-6">
                  <div className="pointer-events-none absolute left-5 top-5 text-4xl opacity-40">☁️</div>
                  <div className="pointer-events-none absolute right-6 top-4 text-4xl opacity-50">🌤️</div>
                  <div className="pointer-events-none absolute bottom-0 left-0 h-10 w-full bg-[#B6C58D]" />

                  <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {roomObjects.map((obj, index) => {
                      const done = completed.includes(index);
                      const unlocked =
                        index === 0 || completed.includes(index - 1);
                      return (
                        <button
                          key={obj.id}
                          disabled={!unlocked || done}
                          onClick={() => openChallenge(index)}
                          className={`flex min-h-[112px] flex-col items-center justify-center rounded-2xl border-2 p-3 text-center shadow-md transition sm:min-h-[135px] ${
                            done
                              ? "border-[#A5C998] bg-[#E3F1D9]"
                              : unlocked
                              ? "border-white bg-[#FFFDF5] hover:-translate-y-1 hover:bg-white"
                              : "border-[#D8C8A7] bg-[#E6D8BC] opacity-60"
                          }`}
                        >
                          <span className="text-4xl sm:text-5xl">
                            {done ? "✅" : unlocked ? obj.emoji : "🔒"}
                          </span>
                          <span className="mt-2 text-xs font-black leading-tight text-[#586A4B] sm:text-sm">
                            {obj.name}
                          </span>
                          <span className="mt-1 text-[10px] font-semibold text-[#8C947C]">
                            {done ? "Bukti ditemukan" : unlocked ? "Ketuk untuk periksa" : "Belum terbuka"}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative z-10 mt-5 flex items-center justify-center">
                    <div className="rounded-full border-4 border-white bg-[#FFF8E8] px-5 py-3 text-center shadow-md">
                      <span className="text-3xl">🕵️</span>
                      <p className="mt-1 text-xs font-black text-[#657C53]">
                        Detektif sedang mencari petunjuk!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#D3C29F] px-4 py-3 text-center text-xs font-bold text-[#6F654F]">
                  💡 Ketuk benda yang sudah terbuka untuk memulai penyelidikan.
                </div>
              </section>

              <aside className="rounded-[2rem] border-4 border-white bg-[#F0F5E9] p-4 shadow-lg sm:p-5">
                <h2 className="text-xl font-black text-[#52764C]">📌 Papan Bukti</h2>
                <p className="mt-1 text-xs text-[#7D8B73]">
                  Kumpulan petunjuk yang berhasil kamu temukan.
                </p>
                <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                  {challenges.map((item, i) => (
                    <div
                      key={item.id}
                      className={`rounded-xl border-2 p-2 text-center ${
                        completed.includes(i)
                          ? "border-[#A7C998] bg-white"
                          : "border-dashed border-[#C8D4BB] bg-[#E5EBDD]"
                      }`}
                    >
                      <div className="text-2xl">
                        {completed.includes(i) ? item.emoji : "❔"}
                      </div>
                      <p className="mt-1 text-[10px] font-bold text-[#718268]">
                        Bukti {i + 1}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-white p-4">
                  <p className="text-sm font-black text-[#648258]">🎯 Misi kamu</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#7B8873]">
                    Periksa setiap benda, selesaikan tantangannya, dan kumpulkan
                    seluruh bukti untuk memecahkan misteri.
                  </p>
                </div>
                <div className="mt-4 rounded-2xl bg-[#FFF1CF] p-4">
                  <p className="text-xs font-black text-[#96763C]">PROGRES</p>
                  <p className="mt-1 text-lg font-black text-[#8D713F]">
                    {total === 0
                      ? "Penyelidikan dimulai!"
                      : total === 8
                      ? "Semua bukti terkumpul!"
                      : `${total} petunjuk berhasil ditemukan`}
                  </p>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>

      {challenge && (
        <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-[#243326]/60 p-2 backdrop-blur-sm sm:items-center sm:p-5">
          <div className="my-auto max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-[1.7rem] border-4 border-white bg-[#FFFCF3] shadow-2xl sm:rounded-[2rem]">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-[#DDEBD2] px-4 py-3 sm:px-6">
              <div>
                <p className="text-[10px] font-black uppercase tracking-wider text-[#779269]">
                  Petunjuk {challenge.id} dari 8 · {challenge.room}
                </p>
                <h2 className="text-lg font-black text-[#456B49] sm:text-2xl">
                  {challenge.title}
                </h2>
              </div>
              <button
                onClick={closeChallenge}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg font-black text-[#68815D]"
                aria-label="Tutup"
              >
                ×
              </button>
            </div>

            <div className="space-y-4 p-4 sm:p-6">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1D1] text-3xl">
                    {challenge.emoji}
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#9B895D]">🕵️ CERITA PENYELIDIKAN</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#66735E]">
                      {challenge.story}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-[#DCE9D3] bg-[#F2F7EC] p-4">
                <p className="text-xs font-black uppercase tracking-wider text-[#729264]">
                  🧩 Tantangan Detektif
                </p>
                <p className="mt-2 text-sm font-bold leading-relaxed text-[#526C4D]">
                  {challenge.instruction}
                </p>
              </div>

              {challenge.mode === "classify" && challenge.items && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
                    <p className="text-xs font-bold text-[#8A967F]">
                      GAMBAR {classIndex + 1} DARI {challenge.items.length}
                    </p>
                    <div className="my-3 text-7xl">
                      {challenge.items[classIndex].emoji}
                    </div>
                    <p className="text-lg font-black text-[#536C4B]">
                      {challenge.items[classIndex].name}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => classifyAnswer("healthy")}
                      className="rounded-2xl border-2 border-[#A8D19B] bg-[#EAF6E5] p-4 font-black text-[#4D8B4A] hover:bg-[#D9EED2]"
                    >
                      <span className="block text-2xl">💚</span>
                      HEALTHY
                    </button>
                    <button
                      onClick={() => classifyAnswer("risky")}
                      className="rounded-2xl border-2 border-[#E8B1A7] bg-[#FCEAE6] p-4 font-black text-[#B45F51] hover:bg-[#F8DCD5]"
                    >
                      <span className="block text-2xl">⚠️</span>
                      RISKY
                    </button>
                  </div>
                </div>
              )}

              {(challenge.mode === "multi" ||
                challenge.mode === "find" ||
                challenge.mode === "symptom" ||
                challenge.mode === "drink") &&
                challenge.items && (
                  <div className="grid grid-cols-2 gap-3">
                    {challenge.items.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => toggle(item.name)}
                        className={`rounded-2xl border-2 p-3 text-center transition sm:p-4 ${
                          selected.includes(item.name)
                            ? "border-[#79A66B] bg-[#E6F3DF] ring-2 ring-[#B7D6A9]"
                            : "border-[#E5E9DC] bg-white hover:border-[#B8CDAA]"
                        }`}
                      >
                        <span className="block text-4xl">{item.emoji}</span>
                        <span className="mt-2 block text-xs font-bold leading-snug text-[#586A50] sm:text-sm">
                          {item.name}
                        </span>
                        <span className="mt-2 block text-[10px] font-black text-[#86A078]">
                          {selected.includes(item.name) ? "✓ DIPILIH" : "KETUK PILIH"}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

              {challenge.mode === "match" && challenge.pairs && (
                <div className="space-y-3">
                  <p className="text-xs font-bold text-[#87927D]">
                    Pilih satu kebiasaan di kiri, lalu pilih manfaatnya di kanan.
                  </p>
                  {challenge.pairs?.map((pair, index) => {
  const rightOption =
    challenge.pairs![challenge.pairs!.length - 1 - index];

  return (
    <div key={pair.left} className="grid grid-cols-2 gap-2">
      <button
        onClick={() => setLeftPick(pair.left)}
        className={`min-h-16 rounded-xl border-2 p-2 text-xs font-bold sm:text-sm ${
          leftPick === pair.left
            ? "border-[#75A66A] bg-[#E5F2DF]"
            : "border-[#E4E8DC] bg-white"
        }`}
      >
        {pair.left}
      </button>

      <button
        onClick={() => {
          if (leftPick) {
            setPairs((prev) => ({
              ...prev,
              [leftPick]: rightOption.right,
            }));
            setLeftPick(null);
          }
        }}
        className={`min-h-16 rounded-xl border-2 p-2 text-xs font-bold sm:text-sm ${
          Object.values(pairs).includes(rightOption.right)
            ? "border-[#75A66A] bg-[#E5F2DF]"
            : "border-[#E4E8DC] bg-white"
        }`}
      >
        {rightOption.right}
        {Object.values(pairs).includes(rightOption.right) && " ✓"}
      </button>
    </div>
  );
})}
                  {Object.keys(pairs).length > 0 && (
                    <button
                      onClick={() => setPairs({})}
                      className="text-xs font-bold text-[#9B7565] underline"
                    >
                      Ulangi pasangan
                    </button>
                  )}
                </div>
              )}

              {(challenge.mode === "sequence" ||
                challenge.mode === "steps") && (
                <div className="space-y-3">
                  <p className="text-xs font-bold text-[#87927D]">
                    Gunakan tombol panah untuk mengubah urutan.
                  </p>
                  {order.map((item, i) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl border-2 border-[#E2E9D9] bg-white p-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF2E2] text-sm font-black text-[#65865A]">
                        {i + 1}
                      </span>
                      <span className="flex-1 text-sm font-bold text-[#5C7053]">
                        {item}
                      </span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => moveOrder(i, -1)}
                          className="h-9 w-9 rounded-lg bg-[#EDF3E8] font-black text-[#66875C]"
                          aria-label="Geser ke atas"
                        >
                          ↑
                        </button>
                        <button
                          onClick={() => moveOrder(i, 1)}
                          className="h-9 w-9 rounded-lg bg-[#EDF3E8] font-black text-[#66875C]"
                          aria-label="Geser ke bawah"
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {feedback && (
                <div
                  className={`rounded-xl p-3 text-sm font-bold ${
                    feedback.startsWith("Hebat!")
                      ? "bg-[#E3F3DE] text-[#4C8545]"
                      : "bg-[#FFF0D9] text-[#9B7439]"
                  }`}
                >
                  {feedback}
                </div>
              )}

              {feedback.startsWith("Hebat!") ? (
                <div className="rounded-2xl border-2 border-[#B8D7A9] bg-[#EDF7E8] p-4">
                  <p className="font-black text-[#4E8048]">🎉 Petunjuk ditemukan!</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#61775A]">
                    {challenge.explanation}
                  </p>
                  <button
                    onClick={closeChallenge}
                    className="mt-4 w-full rounded-full bg-[#6E9B5D] px-5 py-3 font-black text-white"
                  >
                    Kembali ke Rumah Raka
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {challenge.mode === "multi" && (
                    <button
                      onClick={checkMulti}
                      className="w-full rounded-full bg-[#6E9B5D] py-3 font-black text-white"
                    >
                      Periksa Jawaban
                    </button>
                  )}
                  {challenge.mode === "find" && (
                    <button
                      onClick={checkFind}
                      className="w-full rounded-full bg-[#6E9B5D] py-3 font-black text-white"
                    >
                      Periksa Temuan
                    </button>
                  )}
                  {challenge.mode === "symptom" && (
                    <button
                      onClick={() => {
                        const correct = challenge.items!
                          .filter((item) => item.answer === "healthy")
                          .map((item) => item.name);
                        if (
                          selected.length === correct.length &&
                          correct.every((name) => selected.includes(name))
                        ) success();
                        else setFeedback("Periksa lagi gejala yang kamu pilih.");
                      }}
                      className="w-full rounded-full bg-[#6E9B5D] py-3 font-black text-white"
                    >
                      Periksa Gejala
                    </button>
                  )}
                  {challenge.mode === "drink" && (
                    <button
                      onClick={() => {
                        const correct = challenge.items!
                          .filter((item) => item.answer === "healthy")
                          .map((item) => item.name);
                        if (
                          selected.length === correct.length &&
                          correct.every((name) => selected.includes(name))
                        ) success();
                        else setFeedback("Belum tepat. Pilih air putih sebagai pilihan utama.");
                      }}
                      className="w-full rounded-full bg-[#6E9B5D] py-3 font-black text-white"
                    >
                      Periksa Pilihan
                    </button>
                  )}
                  {challenge.mode === "match" && (
                    <button
                      onClick={checkPairs}
                      className="w-full rounded-full bg-[#6E9B5D] py-3 font-black text-white"
                    >
                      Periksa Pasangan
                    </button>
                  )}
                  {(challenge.mode === "sequence" ||
                    challenge.mode === "steps") && (
                    <button
                      onClick={checkSequence}
                      className="w-full rounded-full bg-[#6E9B5D] py-3 font-black text-white"
                    >
                      Periksa Urutan
                    </button>
                  )}
                  <p className="text-center text-[10px] text-[#929B87]">
                    Kamu bisa mencoba kembali jika jawaban belum tepat.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
