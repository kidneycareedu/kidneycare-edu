"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { supabase } from "@/lib/supabase";

const topics = [
  {
    id: "d9d4fac5-a197-402d-8438-655ad0c85493",
    number: "01",
    title: "Pengertian Gagal Ginjal Kronis",
    subtitle: "Kenali organ penting dalam tubuhmu!",
    color: "bg-[#D9F9EC]",
    accent: "#00A86B",
    emoji: "🫘",
    points: [
      ["🩸", "Menyaring darah dan membuang zat sisa melalui urine."],
      ["💧", "Mengatur keseimbangan cairan dan elektrolit."],
      ["❤️", "Membantu mengatur tekanan darah."],
      ["🦴", "Membantu menjaga kesehatan tulang."],
    ],
  },
  {
    id: "ed3b6e2e-cf47-4155-ac32-1d26b2365faa",
    number: "02",
    title: "Faktor Risiko Gagal Ginjal Kronis",
    subtitle: "Kenali kebiasaan dan kondisi yang perlu diwaspadai!",
    color: "bg-[#FFF2D5]",
    accent: "#D99A00",
    emoji: "🔎",
    points: 
[
  ["🧋", "Konsumsi gula dan minuman manis secara berlebihan."],
  ["🧂", "Konsumsi makanan tinggi garam."],
  ["💧", "Kurang asupan air putih."],
  ["🚶‍♀️", "Kurang melakukan aktivitas fisik."],
  ["🧬", "Riwayat keluarga dengan hipertensi dan diabetes melitus."],
  ["🚬", "Kebiasaan merokok."],
  ["💊", "Penggunaan obat antinyeri secara berlebihan."],
],
  },
  {
    id: "49fb88f5-80e3-4b6b-ab1c-4f4004582d94",
    number: "03",
    title: "Tanda dan Gejala Gagal Ginjal Kronis",
    subtitle: "Tubuh bisa memberikan sinyal ketika ginjal terganggu.",
    color: "bg-[#DDF5FF]",
    accent: "#009BD0",
    emoji: "🩺",
    points: [
  ["🚽", "Urine berbusa, berwarna gelap, sering BAK pada malam hari."],
  ["🦶", "Pembengkakan pada kaki, tangan, atau sekitar mata."],
  ["😴", "Mudah lelah dan tubuh terasa lemas."],
  ["🤢", "Mual dan muntah."],
  ["🧴", "Kulit terasa kering dan sering terasa gatal."],
  ["🍽️", "Penurunan nafsu makan."],
],
  },
  {
    id: "505966ea-429e-4aac-af03-d998b6c93ab3",
    number: "04",
    title: "Komplikasi Gagal Ginjal Kronis",
    subtitle: "Gangguan ginjal dapat memengaruhi organ tubuh lainnya.",
    color: "bg-[#EEE4FF]",
    accent: "#9152D8",
    emoji: "⚠️",
    points: [
      ["🩸", "Anemia akibat berkurangnya produksi hormon eritropoietin."],
      ["🦴", "Gangguan tulang dan keseimbangan mineral."],
      ["❤️", "Peningkatan risiko penyakit jantung dan pembuluh darah."],
      ["💧", "Penumpukan cairan dalam tubuh."],
      ["⚡", "Gangguan keseimbangan elektrolit."],
      ["🏥", "Gagal ginjal tahap lanjut yang dapat membutuhkan terapi pengganti ginjal."],
    ],
  },
  
{
  id: "2faad295-be58-4a5c-8292-18129ccc4b65",
  number: "05",
  title: "Pencegahan Gagal Ginjal Kronis",
  subtitle: "Kebiasaan kecil hari ini, manfaat besar untuk masa depan!",
  color: "bg-[#FFE2E8]",
  accent: "#E34F78",
  emoji: "🌱",
  points: [
    ["🩺", "Melakukan pemeriksaan kesehatan secara berkala."],
    ["❤️", "Mengontrol tekanan darah dan kadar gula darah."],
    ["🥗", "Menerapkan pola makan sehat."],
    ["🏃", "Melakukan aktivitas fisik secara teratur."],
    ["🚭", "Menghindari rokok konvensional maupun rokok elektrik (vape)."],
    ["💊", "Menghindari penggunaan obat antinyeri secara berlebihan."],
  ],
},
];

export default function EdukasiPage() {
      const [openTopics, setOpenTopics] = useState<number[]>([]);
      const [completedTopics, setCompletedTopics] = useState<number[]>([]);
      const [openPreventionDetails, setOpenPreventionDetails] = useState<number[]>([]);
      const [openRiskDetails, setOpenRiskDetails] = useState<number[]>([]);
      const [openComplicationDetails, setOpenComplicationDetails] = useState<number[]>([]);
      const [showCelebration, setShowCelebration] = useState<number[]>([]);
     useEffect(() => {
  if (window.location.hash === "#topik-01") {
    setOpenTopics([0]);
  }
}, []);

useEffect(() => {
  const kirimAktivitas = async () => {
    const sessionId = sessionStorage.getItem("kidneycare_session_id");

    if (!sessionId) return;

    try {
      const response = await fetch("/api/aktivitas-sesi", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ session_id: sessionId }),
      });

      if (!response.ok) {
        sessionStorage.removeItem("kidneycare_session_id");
        await supabase.auth.signOut();
        window.location.href = "/login";
      }
    } catch {
      console.log("Gagal memperbarui aktivitas sesi.");
    }
  };

  kirimAktivitas();

  const interval = setInterval(kirimAktivitas, 60 * 1000);

  return () => clearInterval(interval);
}, []);
      async function toggleCompleted(index: number) {
  if (completedTopics.includes(index)) {
    setCompletedTopics((current) =>
      current.filter((item) => item !== index)
    );
    setShowCelebration((current) =>
      current.filter((item) => item !== index)
    );
    return;
  }

  const sessionId = sessionStorage.getItem("kidneycare_session_id");
  const { data: { session } } = await supabase.auth.getSession();

  if (!sessionId || !session) {
    alert("Sesi login tidak ditemukan. Silakan login kembali.");
    window.location.href = "/login";
    return;
  }

  const response = await fetch("/api/aktivitas-materi", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify({
      session_id: sessionId,
      materi_id: topics[index].id,
    }),
  });

  if (!response.ok) {
    const result = await response.json();
    alert(result.error || "Gagal menyimpan aktivitas materi.");
    return;
  }

  setCompletedTopics((current) => [...current, index]);
  setShowCelebration((current) => [...current, index]);

  setTimeout(() => {
    setShowCelebration((current) =>
      current.filter((item) => item !== index)
    );
  }, 3000);
}

  function toggleTopic(index: number) {
    setOpenTopics((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  }
  function togglePreventionDetail(index: number) {
  setOpenPreventionDetails((current) =>
    current.includes(index)
      ? current.filter((item) => item !== index)
      : [...current, index]
  );
}
function toggleRiskDetail(index: number) {
  setOpenRiskDetails((current) =>
    current.includes(index)
      ? current.filter((item) => item !== index)
      : [...current, index]
  );
}
function toggleComplicationDetail(index: number) {
  setOpenComplicationDetails((current) =>
    current.includes(index)
      ? current.filter((item) => item !== index)
      : [...current, index]
  );
}
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5FFF9] text-[#27345C]">

{/* HEADER */}
<header className="flex items-center justify-between gap-3 border-b-4 border-white bg-white px-4 py-3 shadow-sm sm:px-7">
  <div className="flex items-center gap-2.5">
    <Image
      src="/images/logo-kidneycare.png"
      alt="Logo KidneyCare"
      width={48}
      height={48}
      className="h-10 w-10 object-contain"
    />

    <div>
      <h1 className="text-lg font-black text-[#008C59]">
        KidneyCare
      </h1>
      <p className="text-[10px] font-bold text-[#82908B]">
        Materi Edukasi
      </p>
    </div>
  </div>

  <a
    href="/dashboard-responden"
    className="rounded-xl bg-[#D9F9E9] px-3 py-2.5 text-xs font-black text-[#008C59] transition hover:bg-[#BFF2D9] sm:px-4"
  >
    ← Dashboard
  </a>
</header>

{/* HERO */}
<section className="relative overflow-hidden bg-gradient-to-br from-[#E5F8EF] via-[#D7F1F5] to-[#EAF4FF] px-4 py-7 sm:px-6 sm:py-16 md:px-12 md:py-24">
  <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#B9EBD3]/50 sm:h-72 sm:w-72" />
  <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#B9DFF0]/40" />

  <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-12">
    <div className="text-center md:text-left">
      <span className="inline-block rounded-full bg-white/80 px-4 py-2 text-xs font-extrabold text-[#28734D] shadow-sm sm:px-5 sm:text-sm">
        💚 RUANG BELAJAR KIDNEYCARE
      </span>

      <h1 className="mt-4 font-[var(--font-baloo)] text-xl font-extrabold leading-snug text-[#176B4A] sm:mt-6 sm:text-4xl sm:leading-tight md:text-6xl">
        Yuk, Kenali Kesehatan Ginjal!
      </h1>

      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#46685A] sm:mt-5 sm:text-base sm:leading-8 md:mx-0 md:text-lg">
        Ginjal punya peran penting bagi tubuh kita.
        Yuk, kenali gagal ginjal kronis, faktor risikonya,
        tanda dan gejalanya, serta cara menjaga kesehatan ginjal!
      </p>

      <a
        href="/edukasi#topik-01"
        className="mt-5 inline-flex rounded-full bg-[#B9EBD3] px-6 py-3 text-sm font-extrabold text-[#176B4A] shadow-md transition hover:-translate-y-1 hover:bg-[#A5DFC2] hover:shadow-lg sm:mt-8 sm:px-8 sm:py-4 sm:text-base"
      >
        Mulai Belajar ✨
      </a>
    </div>

    <div className="relative mx-auto mt-2 w-full max-w-[230px] rounded-[2rem] bg-white/70 p-4 shadow-xl backdrop-blur-sm sm:mt-0 sm:max-w-[390px] sm:rounded-[3rem] sm:p-5 sm:shadow-2xl">
      <Image
        src="/images/hello-kidney.png"
        alt="Ilustrasi ginjal KidneyCare"
        width={440}
        height={440}
        className="h-auto w-full object-contain"
        priority
      />

      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-[#B9EBD3] px-4 py-2 text-xs font-extrabold text-[#176B4A] shadow-lg sm:-bottom-4 sm:px-5 sm:py-3 sm:text-base">
        Sayangi Ginjalmu! 💚
      </div>
    </div>
  </div>
</section>

{/* INTRODUCTION */}
<section className="mx-auto max-w-6xl px-6 py-6 md:px-12 md:py-8">
  <div className="rounded-2xl border border-[#C9F3DF] bg-white px-4 py-3 shadow-sm md:px-6 md:py-4">
    <div className="flex items-center gap-3 text-left">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D9F9EC] text-2xl md:h-12 md:w-12 md:text-3xl">
        👋
      </div>
      <div>
        <h2 className="font-[var(--font-baloo)] text-lg font-extrabold md:text-xl">
          Hallo, Sobat Kidney!
        </h2>
        <p className="mt-0.5 text-xs leading-relaxed text-[#536581] md:text-sm">
          Yuk, baca setiap materi dan pelajari cara mencegah gagal ginjal kronis sejak remaja!
        </p>
      </div>
    </div>
  </div>
</section>


      {/* TOPICS */}
      <section id="materi" className="mx-auto max-w-6xl space-y-4 md:space-y-10 px-6 pb-16 md:px-12">
        {topics.map((topic, index) => (
          <article
            id={`topik-${topic.number}`}
            key={topic.number}
            className={`scroll-mt-8 overflow-hidden rounded-[2rem] border border-white shadow-sm ${topic.color}`}
          >
            
<div className="p-3 md:p-4">
  <button
    type="button"
    onClick={() => toggleTopic(index)}
    aria-expanded={openTopics.includes(index)}
    className="grid w-full grid-cols-[38px_42px_minmax(0,1fr)_32px] items-center gap-1.5 rounded-[1.25rem] bg-white/95 p-2 text-left shadow-sm transition hover:shadow-md sm:grid-cols-[64px_72px_minmax(0,1fr)_44px] sm:gap-2 sm:p-4 md:grid-cols-[82px_90px_minmax(0,1fr)_56px] md:gap-3 md:px-5 md:py-4"
  >
    {/* NOMOR MATERI */}
    <span
      className="flex h-9 w-9 items-center justify-center rounded-xl text-base font-black sm:h-12 sm:w-12 sm:text-xl md:h-16 md:w-16 md:text-3xl"
      style={{
        color: topic.accent,
        backgroundColor: `${topic.accent}25`,
      }}
    >
      {topic.number.toString().padStart(2, "0")}
    </span>

    {/* ILUSTRASI */}
    <span
      className="flex h-10 items-center justify-start border-r-2 text-2xl sm:h-14 sm:text-4xl md:h-20 md:text-6xl"
      style={{
        borderColor: `${topic.accent}55`,
      }}
    >
      {topic.emoji}
    </span>

    {/* JUDUL DAN DESKRIPSI */}
    <span className="min-w-0">
      <span className="block font-[var(--font-baloo)] text-sm font-extrabold leading-tight sm:text-base md:text-2xl text-[#172D46] md:text-2xl">
        {topic.title}
      </span>
      <span className="mt-1 block text-[10px] leading-snug sm:text-xs md:text-base text-[#536581] md:text-base">
        {topic.subtitle}
      </span>
    </span>

    {/* TOMBOL PANAH */}
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1596AC] text-white shadow-sm md:h-14 md:w-14">
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          transform: openTopics.includes(index)
            ? "rotate(90deg)"
            : "rotate(0deg)",
          transition: "transform 0.3s ease",
        }}
      >
        <path
          d="M9 5L16 12L9 19"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  </button>
</div>

{openTopics.includes(index) && (
  <div className="mt-4 px-2 pb-6 md:mt-7 md:px-6 md:pb-8 lg:px-8">

    
{index === 0 && (
  <>
    <div className="mt-4 md:mt-7 grid items-center gap-3 md:gap-6 md:grid-cols-2">
      <div className="rounded-3xl bg-white p-3">
        <Image
          src="/images/ginjalku-ini.png"
          alt="Ilustrasi organ ginjal"
          width={500}
          height={350}
          className="mx-auto h-auto max-h-40 w-full object-contain md:max-h-64"
        />
      </div>

      <div className="rounded-2xl bg-white/80 p-4 md:rounded-3xl md:p-6">
        <h3 className="text-sm font-extrabold md:text-xl">
          🫘 Apa itu ginjal?
        </h3>
        <p className="mt-3 text-xs leading-6 text-[#65718A] md:text-sm md:leading-7">
          Ginjal adalah sepasang organ berbentuk seperti
          kacang yang terletak di bagian belakang rongga
          perut, di kanan dan kiri tulang belakang.
          Ginjal membantu menjaga keseimbangan tubuh.
        </p>
      </div>
    </div>
  </>
)}

              {index === 1 && (
                <div className="mt-7 rounded-2xl bg-white/80 p-4 md:rounded-3xl md:p-6">
                  <h3 className="text-sm font-extrabold md:text-xl">
                    🔎 Kenali kelompok faktor risikonya
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#65718A] md:text-sm md:leading-7">
                    Risiko dapat berasal dari penyakit tertentu,
                    kebiasaan sehari-hari, maupun faktor keturunan.
                  </p>
                </div>
              )}

              {index === 2 && (
                <div className="mt-7 rounded-2xl bg-white/80 p-4 md:rounded-3xl md:p-6">
                  <h3 className="text-sm font-extrabold md:text-xl">
                    👀 Apa yang perlu diperhatikan?
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#65718A] md:text-sm md:leading-7">
                    Pada tahap awal, penyakit ginjal kronis sering
                    tidak menimbulkan gejala yang jelas. Keluhan
                    dapat muncul ketika fungsi ginjal semakin menurun.
                  </p>
                </div>
              )}

              {index === 3 && (
                <div className="mt-7 rounded-2xl bg-white/80 p-4 md:rounded-3xl md:p-6">
                  <h3 className="text-sm font-extrabold md:text-xl">
                    ⚠️ Mengapa komplikasi bisa terjadi?
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#65718A] md:text-sm md:leading-7">
                    Penurunan fungsi ginjal dapat menyebabkan
                    penumpukan zat sisa dan gangguan keseimbangan
                    cairan maupun mineral di dalam tubuh.
                  </p>
                </div>
              )}

              {index === 4 && (
                <div className="mt-7 rounded-2xl bg-white/80 p-4 md:rounded-3xl md:p-6">
                  <h3 className="text-sm font-extrabold md:text-xl">
                    🌱 Mulai dari kebiasaan sehari-hari!
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#65718A] md:text-sm md:leading-7">
                    Menjaga kesehatan ginjal dapat dimulai sejak
                    remaja melalui pola hidup sehat dan kebiasaan
                    yang baik.
                  </p>
                </div>
              )}

              <div className="mt-7">
                <h3 className="mb-4 px-2 text-base leading-snug font-extrabold md:px-0 md:text-lg">
                  {index === 0
                    ? "💚 Fungsi penting ginjal"
                    : index === 1
                    ? "🚩 Faktor yang perlu diwaspadai"
                    : index === 2
                    ? "🩺 Tanda dan gejala yang dapat muncul"
                    : index === 3
? <span className="text-sm md:text-lg">🧩 Beberapa komplikasi yang dapat terjadi</span>
                    : "✨ Kebiasaan baik untuk menjaga ginjal"}
                </h3>

                
<div className={`grid gap-3 ${index === 4 ? "grid-cols-1" : "sm:grid-cols-2"}`}>
  {topic.points.map((point, pointIndex) => {
    
    const riskDetails = [
  {
    question: "Siapa yang suka boba, kopi susu, atau minuman kekinian?",
    text: "Makanan dan minuman manis seperti boba, soda, permen, dan dessert kekinian mengandung gula tambahan. Jika terlalu sering dikonsumsi, gula berlebih dapat meningkatkan risiko obesitas dan diabetes.",
    highlightTitle: "💡 Apa hubungannya dengan ginjal?",
    highlightText: "Diabetes yang tidak terkontrol dalam jangka panjang dapat merusak pembuluh darah kecil di ginjal.",
  },
  {
    question: "Coba perhatikan makanan favoritmu! Apakah sering makan mi instan, keripik, sosis, atau nugget?",
    text: "Makanan tersebut dapat mengandung natrium dalam jumlah tinggi. Kebiasaan mengonsumsi garam berlebihan dapat meningkatkan tekanan darah.",
    highlightTitle: "💡 Apa hubungannya dengan ginjal?",
    highlightText: "Tekanan darah tinggi dalam waktu lama dapat merusak pembuluh darah ginjal.",
  },
  {
    question: "Pernah terlalu asyik bermain atau belajar sampai lupa minum?",
    text: "Kurang minum, terutama setelah berolahraga atau beraktivitas di luar ruangan, dapat menyebabkan dehidrasi.",
    highlightTitle: "💡 Apa hubungannya dengan ginjal?",
    highlightText: "Dehidrasi berat dapat mengurangi aliran darah ke ginjal dan mengganggu fungsinya.",
  },
  {
    question: "Lebih sering duduk bermain HP daripada bergerak?",
    text: "Kurang bergerak dapat meningkatkan risiko penumpukan lemak dan obesitas.",
    highlightTitle: "💡 Apa hubungannya dengan ginjal?",
    highlightText: "Obesitas meningkatkan risiko diabetes dan tekanan darah tinggi yang dapat menyebabkan kerusakan ginjal.",
  },
  {
    question: "Apakah orang tua atau anggota keluargamu memiliki tekanan darah tinggi atau diabetes?",
    text: "Riwayat hipertensi atau diabetes dalam keluarga dapat meningkatkan risiko seseorang mengalami kondisi serupa. Jika memiliki riwayat keluarga tersebut, penting untuk lebih memperhatikan kesehatan dan menjaga pola hidup sejak dini.",
    highlightTitle: "💡 Apa hubungannya dengan ginjal?",
    highlightText: "Hipertensi dan diabetes yang tidak terkontrol dapat merusak pembuluh darah ginjal. Kerusakan yang berlangsung dalam jangka panjang dapat meningkatkan risiko gagal ginjal kronis.",
  },
  {
    question: "Menurutmu, apakah vape lebih aman daripada rokok biasa?",
    text: "Rokok konvensional maupun vape mengandung zat yang dapat membahayakan tubuh. Nikotin dapat mengganggu pembuluh darah dan meningkatkan tekanan darah.",
    highlightTitle: "💡 Apa hubungannya dengan ginjal?",
    highlightText: "Gangguan pembuluh darah dapat mengurangi aliran darah menuju ginjal dan meningkatkan risiko kerusakan ginjal.",
  },
  {
    question: "Pernah minum obat pereda nyeri saat sakit kepala atau nyeri otot?",
    text: "Obat antinyeri tertentu, seperti ibuprofen, dapat mengganggu fungsi ginjal jika digunakan berlebihan, dalam jangka panjang, atau saat mengalami dehidrasi.",
    highlightTitle: "💡 Apa hubungannya dengan ginjal?",
    highlightText: "Penggunaan obat antinyeri tertentu secara berlebihan dapat mengurangi aliran darah menuju ginjal. Jika berlangsung terus-menerus, kondisi ini dapat menyebabkan kerusakan jaringan ginjal dan mengganggu kemampuannya menyaring darah.",
  },
];

const complicationDetails = [
  {
    question: "Mengapa penderita gagal ginjal kronis bisa sering merasa lelah dan lemas?",
    text: "Kerusakan ginjal menyebabkan produksi hormon eritropoietin berkurang. Padahal, hormon ini berperan dalam pembentukan sel darah merah. Kekurangan hormon tersebut dapat menyebabkan anemia.",
    highlightTitle: "💡 Apa yang terjadi pada tubuh?",
    highlightText: "Jumlah sel darah merah menurun, sehingga pasokan oksigen ke jaringan tubuh berkurang. Akibatnya, tubuh mudah lelah, lemas, dan pucat.",
  },
  {
    question: "Apa yang terjadi pada tulang ketika ginjal tidak lagi mampu mengatur mineral dengan baik?",
    text: "Gagal ginjal kronis mengganggu pengaturan kadar kalsium dan fosfor serta aktivasi vitamin D. Ketidakseimbangan ini dapat mengganggu proses pembentukan dan pemeliharaan tulang.",
    highlightTitle: "💡 Apa dampaknya?",
    highlightText: "Tulang dapat menjadi lemah, rapuh, dan lebih mudah mengalami kerusakan.",
  },
  {
    question: "Mengapa kerusakan ginjal juga dapat berdampak pada jantung?",
    text: "Gagal ginjal kronis dapat menyebabkan tekanan darah tinggi, penumpukan cairan, dan gangguan keseimbangan mineral. Berbagai kondisi ini dapat meningkatkan beban kerja jantung.",
    highlightTitle: "💡 Apa dampaknya?",
    highlightText: "Risiko penyakit jantung dan pembuluh darah meningkat, termasuk gangguan fungsi jantung.",
  },
  {
    question: "Ke mana perginya kelebihan cairan jika ginjal tidak mampu membuangnya?",
    text: "Pada gagal ginjal kronis, kemampuan ginjal membuang kelebihan air dan natrium melalui urine menurun. Akibatnya, cairan tertahan dan menumpuk di dalam tubuh.",
    highlightTitle: "💡 Bagian tubuh mana yang dapat terdampak?",
    highlightText: "Penumpukan cairan dapat menyebabkan pembengkakan pada kaki, tangan, dan wajah. Jika cairan menumpuk di paru-paru, penderita dapat mengalami sesak napas.",
  },
  {
    question: "Mengapa kadar kalium yang terlalu tinggi bisa berbahaya bagi tubuh?",
    text: "Ginjal yang mengalami kerusakan tidak mampu mengatur kadar elektrolit, terutama kalium, secara optimal. Akibatnya, elektrolit dapat menumpuk atau mengalami ketidakseimbangan.",
    highlightTitle: "💡 Apa dampaknya?",
    highlightText: "Gangguan elektrolit dapat memengaruhi kerja otot dan saraf. Kadar kalium yang terlalu tinggi bahkan dapat menyebabkan gangguan irama jantung.",
  },
  {
    question: "Apa yang terjadi jika kerusakan ginjal semakin berat dan fungsinya semakin menurun?",
    text: "Pada tahap lanjut, kemampuan ginjal untuk menyaring zat sisa dan membuang kelebihan cairan dapat menurun hingga tidak lagi mencukupi kebutuhan tubuh.",
    highlightTitle: "💡 Bagaimana fungsi ginjal dapat digantikan?",
    highlightText: "Penderita mungkin membutuhkan terapi pengganti ginjal, seperti hemodialisis (penyaringan darah menggunakan mesin), dialisis peritoneal (memanfaatkan selaput peritoneum), atau transplantasi ginjal (penggantian ginjal dari pendonor).",
  },
];

const details = [
  {
   illustration: "📋",
heading: "Yuk, periksa kesehatanmu secara berkala!",
text: "Merasa sehat bukan berarti kondisi tubuh selalu baik-baik saja. Pemeriksaan kesehatan membantu mengetahui kondisi tubuh dan mendeteksi gangguan kesehatan sejak dini.",
highlightTitle: "💡 APA SAJA YANG PERLU DIPERIKSA?",
highlightText: "Tekanan darah, kadar gula darah, dan fungsi ginjal.",
tip: "Jangan menunggu sampai sakit untuk memeriksakan kesehatanmu, ya!",
},
  {
   illustration: "💓",
text: "Tekanan darah dan kadar gula darah yang terkontrol membantu menjaga pembuluh darah ginjal agar tetap sehat.",
highlightTitle: "💡 TIPS",
highlightText: "Periksa tekanan darah dan kadar gula darah secara berkala agar perubahannya dapat diketahui sejak dini.",
},
  {
  illustration: "🍎",
items: [
  {
    illustration: "🧂",
    title: "Jangan terlalu banyak garam!",
    text: "Pernah merasa makanan kurang enak kalau tidak asin? Hati-hati, terlalu banyak garam bisa meningkatkan tekanan darah dan membebani ginjal.",
    highlightTitle: "💡 TAHUKAH KAMU?",
    highlightText: "Batas konsumsi garam yang dianjurkan sekitar 5 gram atau 1 sendok teh per hari.",
    tip: "Kurangi kebiasaan menambahkan garam atau penyedap secara berlebihan!",
  },
  {
    illustration: "🍬",
    title: "Kurangi makanan dan minuman manis!",
    text: "Siapa yang suka minuman boba atau teh manis? Boleh saja sesekali, tetapi jangan sampai terlalu sering, ya!",
    highlightTitle: "💡 BATAS KONSUMSI GULA",
    highlightText: "Maksimal 50 gram atau sekitar 4 sendok makan gula tambahan per hari.",
    tip: "Biasakan memilih minuman tanpa tambahan gula.",
  },
  {
    illustration: "🥗",
    title: "Ayo, penuhi piringmu dengan sayur dan buah!",
    text: "Jangan hanya memilih makanan yang kamu suka. Tubuh juga membutuhkan vitamin, mineral, dan serat dari sayur serta buah.",
    highlightTitle: "💡 TARGET HARIAN",
    highlightText: "Minimal 400 gram per hari, terdiri dari 250 gram sayur dan 150 gram buah (WHO, 2023).",
    tip: "Tambahkan buah saat sarapan dan sayur saat makan siang atau malam.",
  },
  {
    illustration: "🐟",
    title: "Pilih protein yang lebih sehat!",
    text: "Protein dibutuhkan tubuh untuk membangun dan memperbaiki jaringan. Namun, pilih sumber protein yang rendah lemak, seperti ikan, dada ayam tanpa kulit, tahu, tempe, dan putih telur.",
    tip: "Variasikan laukmu agar kebutuhan gizi tetap terpenuhi!",
  },
  {
    illustration: "💧",
    title: "Jangan lupa minum air putih!",
    text: "Terlalu asyik bermain atau belajar sampai lupa minum? Yuk, biasakan memenuhi kebutuhan cairan tubuh setiap hari.",
    highlightTitle: "💡 KEBIASAAN BAIK",
    highlightText: "Sekitar 8–10 gelas air putih per hari dapat menjadi gambaran umum. Kebutuhan setiap orang berbeda sesuai usia, aktivitas, cuaca, dan kondisi kesehatan.",
    tip: "Sediakan botol minum agar kamu tidak lupa minum!",
  },
  {
    illustration: "🥤",
    title: "Jangan terlalu sering minum minuman kemasan!",
    text: "Teh kemasan, soda, dan minuman berenergi sering mengandung gula tambahan dalam jumlah tinggi. Jika dikonsumsi berlebihan, asupan gula dapat meningkatkan risiko obesitas dan diabetes yang berhubungan dengan gangguan ginjal.",
    tip: "Saat haus, yuk, pilih air putih daripada minuman manis kemasan!",
  },
],
},
  {
  illustration: "🏃",
  text: "Jangan habiskan terlalu banyak waktu dengan duduk atau berbaring. Yuk, luangkan waktu untuk melakukan aktivitas fisik agar tubuh tetap sehat dan bugar.",
  highlightTitle: "💡 TARGET AKTIVITAS FISIK",
  highlightText: "Lakukan aktivitas fisik minimal 60 menit setiap hari, seperti berjalan kaki, bersepeda, berenang, atau bermain bulu tangkis.",
  tip: "Pilih aktivitas fisik yang kamu sukai agar lebih mudah menjadikannya kebiasaan sehari-hari!",
},
  {
  illustration: "🚭",
  text: "Rokok bukan hanya berbahaya bagi paru-paru, tetapi juga dapat mengganggu kesehatan ginjal. Zat berbahaya di dalam rokok dan vape dapat merusak pembuluh darah, termasuk pembuluh darah di ginjal.",
  highlightTitle: "💡 TAHUKAH KAMU?",
  highlightText: "Nikotin dan zat kimia lainnya dapat mengganggu fungsi pembuluh darah dan meningkatkan risiko kerusakan ginjal.",
  tip: "Hindari mencoba rokok maupun vape, meskipun hanya sekali.",
},
  {
  illustration: "🧑‍⚕️",
  text: "Saat merasa sakit, obat pereda nyeri memang dapat membantu. Namun, penggunaan yang berlebihan atau tidak sesuai aturan dapat mengganggu fungsi ginjal dan menyebabkan kerusakan ginjal.",
  highlightTitle: "💡 PERLU DIINGAT!",
  highlightText: "Gunakan obat pereda nyeri sesuai aturan pakai atau anjuran tenaga kesehatan.",
  tip: "Jangan menambah dosis atau terlalu sering mengonsumsi obat antinyeri tanpa berkonsultasi dengan tenaga kesehatan.",
},
    ];

    const isRiskTopic = index === 1;
const isComplicationTopic = index === 3;

const isOpen = isRiskTopic
  ? openRiskDetails.includes(pointIndex)
  : isComplicationTopic
    ? openComplicationDetails.includes(pointIndex)
    : openPreventionDetails.includes(pointIndex);

const currentDetail = details[pointIndex];
const currentRiskDetail = riskDetails[pointIndex];
const currentComplicationDetail = complicationDetails[pointIndex];


    const illustrations = [
      "bg-[#EAF4FF]",
      "bg-[#FFEAF0]",
      "bg-[#FFF5DF]",
      "bg-[#E8F7FF]",
      "bg-[#F8EAFE]",
      "bg-[#EAF0FF]",
    ];

    return (
      <div
        key={pointIndex}
        onClick={
  index === 1
    ? () => toggleRiskDetail(pointIndex)
    : index === 3
      ? () => toggleComplicationDetail(pointIndex)
      : index === 4
        ? () => togglePreventionDetail(pointIndex)
        : undefined
}
        className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-200 ${
          index === 1 || index === 3 || index === 4
  ? "cursor-pointer hover:-translate-y-1 hover:shadow-md"
  : ""
        } ${
          index === 1 && isOpen
  ? "border-[#E7C56B] shadow-md"
  : index === 3 && isOpen
    ? "border-[#B9A0E8] shadow-md"
    : index === 4 && isOpen
      ? "border-[#9EDCF4] shadow-md"
      : "border-[#E8EAF0]"
        }`}
      >
        <div className="flex items-center gap-3 p-3 md:gap-4 md:p-4">
          <div
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-4xl md:h-20 md:w-20 md:text-5xl ${
              illustrations[pointIndex % illustrations.length]
            }`}
          >
            {point[0]}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold leading-6 text-[#27345C] md:text-sm md:leading-7">
              {point[1]}
            </p>

            
          </div>

          {(index === 1 || index === 3 || index === 4) && (
  <div
    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF6FF] text-[#3196B5] transition-transform duration-200 ${
      isOpen ? "rotate-180" : ""
    }`}
  >
    <ChevronDown size={20} strokeWidth={2.5} />
  </div>
)}
        </div>

{index === 1 && isOpen && currentRiskDetail && (
  <div className="mx-3 mb-3 rounded-xl border-t border-[#F1DCA5] bg-[#FFFAEC] p-3 md:mx-4 md:mb-4 md:p-4">
    <p className="mb-2 text-sm font-extrabold leading-6 text-[#A16D00] md:text-base">
      {currentRiskDetail.question}
    </p>

    <p className="text-xs leading-6 text-[#27345C] md:text-sm md:leading-7">
      {currentRiskDetail.text}
    </p>

    <div className="mt-3 rounded-xl bg-white p-3">
      <p className="mb-1 text-xs font-extrabold text-[#A16D00] md:text-sm">
        {currentRiskDetail.highlightTitle}
      </p>
      <p className="text-xs leading-6 text-[#27345C] md:text-sm md:leading-7">
        {currentRiskDetail.highlightText}
      </p>
    </div>
  </div>
)}

{index === 3 && isOpen && currentComplicationDetail && (
  <div className="mx-3 mb-3 rounded-xl border-t border-[#E2D5F5] bg-[#F7F2FF] p-3 md:mx-4 md:mb-4 md:p-4">
    <p className="mb-2 text-sm font-extrabold leading-6 text-[#7553A6] md:text-base">
      {currentComplicationDetail.question}
    </p>

    <p className="text-xs leading-6 text-[#27345C] md:text-sm md:leading-7">
      {currentComplicationDetail.text}
    </p>

    <div className="mt-3 rounded-xl bg-white p-3">
      <p className="mb-1 text-xs font-extrabold text-[#7553A6] md:text-sm">
        {currentComplicationDetail.highlightTitle}
      </p>
      <p className="text-xs leading-6 text-[#27345C] md:text-sm md:leading-7">
        {currentComplicationDetail.highlightText}
      </p>
    </div>
  </div>
)}

        {index === 4 && isOpen && currentDetail && (
  <div className="mx-3 mb-3 rounded-xl border-t border-[#D9EAF5] bg-[#EFF8FF] p-3 md:mx-4 md:mb-4 md:p-4">
    <div className="mb-3">

      {!("items" in currentDetail) && (
  <div className="flex-1 space-y-3">
    <p className="text-xs leading-6 text-black md:text-sm md:leading-7">
      {currentDetail.text}
    </p>

    {"highlightTitle" in currentDetail && (
      <div className="rounded-xl border border-[#F5D995] bg-[#FFF8E8] p-3">
        <p className="mb-2 text-[10px] font-extrabold text-[#A87922] md:text-sm">
          {currentDetail.highlightTitle}
        </p>
        <p className="text-xs leading-6 text-[#665333] md:text-sm">
          {currentDetail.highlightText}
        </p>
      </div>
    )}

    {"tip" in currentDetail && (
      <div className="rounded-xl border border-[#BCE5D0] bg-[#EDFAF2] p-3">
        <p className="text-xs leading-6 text-[#28734F] md:text-sm">
          <span className="font-extrabold">🌼 Tips: </span>
          {currentDetail.tip}
        </p>
      </div>
    )}
  </div>
)}
    </div>

    {"items" in currentDetail && currentDetail.items && (
      <div className="grid gap-2 sm:grid-cols-2">
        {currentDetail.items.map((item, itemIndex) => (
  <div
    key={itemIndex}
    className="rounded-2xl border border-[#E2EDF7] bg-white p-4 md:p-5"
  >
    {/* JUDUL DAN EMOJI */}
<div className="mb-2 flex items-start gap-2">
  <p className="text-xs font-extrabold leading-6 text-[#27345C] md:text-sm md:leading-7">
    {String.fromCharCode(97 + itemIndex)}. {item.title}{" "}
    <span className="text-base md:text-lg">{item.illustration}</span>
  </p>
</div>

    {/* PENJELASAN */}
    <p className="text-xs leading-6 text-black md:text-sm md:leading-7">
      {item.text}
    </p>

    {/* INFORMASI TAMBAHAN */}
    {item.highlightTitle && (
      <div className="mt-3 rounded-xl border border-[#F5D995] bg-[#FFF8E8] p-3">
        <p className="mb-2 text-[9px] font-extrabold text-black md:text-sm">
          {item.highlightTitle}
        </p>
        <p className="text-[10px] leading-5 text-black md:text-sm md:leading-7">
          {item.highlightText}
        </p>
      </div>
    )}

    {/* TIPS */}
    {item.tip && (
      <div className="mt-3 rounded-xl border border-[#BCE5D0] bg-[#EDFAF2] p-3">
        <p className="text-[10px] leading-5 text-black md:text-sm md:leading-7">
          <span className="font-extrabold">🌼 Tips: </span>
          {item.tip}
        </p>
      </div>
    )}
  </div>
))}
      </div>
    )}
  </div>
)}
      </div>
    );
  })}
</div>
</div>


{index === 0 && (
  <div className="mt-5 rounded-2xl bg-white/80 p-4 md:mt-7 md:rounded-3xl md:p-6">
    <h3 className="text-sm font-extrabold md:text-xl">
      ⚠️ Apa itu gagal ginjal kronis?
    </h3>
    <p className="mt-3 text-xs leading-6 text-[#65718A] md:text-sm md:leading-7">
      Ketika fungsi ginjal terganggu, zat sisa dapat menumpuk
      di dalam tubuh dan menyebabkan berbagai masalah kesehatan.
      Gagal ginjal kronis adalah kondisi ketika fungsi ginjal
      mengalami penurunan atau kerusakan yang berlangsung selama{" "}
      <span className="inline-block rounded-md bg-[#E9F9D9] px-2 py-0.5 font-extrabold text-[#258052]">
        lebih dari tiga bulan
      </span>
      . Kondisi ini dapat berkembang secara bertahap, sehingga
      kemampuan ginjal dalam menjalankan fungsinya semakin menurun.
    </p>
  </div>
)}

              {index === 4 && (
                <div className="mt-4 rounded-2xl bg-[#27345C] p-4 text-white md:mt-7 md:rounded-3xl md:p-6">
                  <p className="text-base font-extrabold md:text-lg">
                    💚 Ingat, Teman KidneyCare!
                  </p>
                  <p className="mt-2 text-xs leading-6 text-white/85 md:text-sm md:leading-7">
                    Kebiasaan sehat yang dilakukan sejak remaja
                    dapat membantu menjaga kesehatan ginjal
                    hingga masa mendatang.
                  </p>
                </div>
              )}

<div className="mt-6 rounded-2xl border-2 border-[#B8ED00] bg-[#E9F9D9] p-4 shadow-sm md:p-5">
  <label className="flex cursor-pointer items-start gap-3">
    <input
      type="checkbox"
      checked={completedTopics.includes(index)}
      onChange={() => toggleCompleted(index)}
      className="mt-1 h-5 w-5 shrink-0 accent-[#00A86B]"
    />
    <span className="text-sm font-extrabold leading-relaxed text-[#27345C] md:text-base">
      Saya sudah membaca dan memahami materi {index + 1}
    </span>
  </label>
</div>
{showCelebration.includes(index) && (
  <div className="fixed inset-0 z-[999] flex items-center justify-center bg-[#27345C]/50 p-4 backdrop-blur-sm">

    <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border-4 border-[#FFDE00] bg-gradient-to-br from-[#FFF7C2] via-[#FFE5F1] to-[#DDF7FF] p-6 text-center shadow-2xl animate-[pop-in_0.4s_ease-out]">

      {/* CONFETTI */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i * 10) * (Math.PI / 180);
          const distance = 100 + (i % 5) * 35;
          const x = Math.cos(angle) * distance;
          const y = Math.sin(angle) * distance + 100;

          const colors = [
            "#FF55A5", "#FFDE00", "#00C878",
            "#00BFFF", "#A45AFF", "#FF6848",
          ];

          return (
            <span
              key={i}
              className="confetti-piece"
              style={{
                backgroundColor: colors[i % colors.length],
                width: `${7 + (i % 4) * 2}px`,
                height: `${10 + (i % 3) * 4}px`,
                "--x": `${x}px`,
                "--y": `${y}px`,
                animationDelay: `${(i % 6) * 0.04}s`,
              } as React.CSSProperties}
            />
          );
        })}
      </div>

      <p className="text-2xl font-extrabold text-[#27345C] md:text-3xl">
        YEAY, KAMU HEBAT! 🎉
      </p>

      <p className="mt-2 text-sm font-bold text-[#65718A] md:text-base">
        Materi {index + 1} berhasil kamu selesaikan!
      </p>

      <img
  src="/images/good-job.png"
  alt="Good Job"
  width={180}
  height={180}
  className="mx-auto mt-3 h-36 w-auto object-contain md:h-44"
/>

      <p className="mt-2 text-sm font-semibold leading-relaxed text-[#27345C] md:text-base">
        Terus semangat belajar dan jaga kesehatan ginjalmu, ya! 💚
      </p>

    </div>
  </div>
)}

</div>
          )}
      </article>
    ))}
    
    {/* REFERENSI MATERI */}
    <details className="group overflow-hidden rounded-[2rem] border-2 border-[#C9F3DF] bg-white shadow-sm">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-[#EDFAF2] p-4 transition hover:bg-[#E3F7EC] md:p-5 [&::-webkit-details-marker]:hidden">
        <div className="flex items-center gap-3">
          <span className="text-2xl md:text-3xl">📚</span>
          <div>
            <h2 className="font-[var(--font-baloo)] text-lg font-extrabold text-[#008F61] md:text-2xl">
              Referensi Materi
            </h2>
            <p className="text-xs text-[#536581] md:text-sm">
              Ketuk untuk melihat seluruh sumber bacaan KidneyCare.
            </p>
          </div>
        </div>
        <ChevronDown
          size={22}
          className="shrink-0 text-[#008F61] transition-transform duration-300 group-open:rotate-180"
        />
      </summary>

      <div className="space-y-3 p-4 md:p-6">
        {[
          {
            title: "Atrie et al. (2025) — Edukasi kesehatan untuk pencegahan penyakit ginjal",
            text: "Atrie, U. Y., Sari, Y. K., Anita, D. C., Mesya, & Dewi, C. H. T. (2025). Buku Referensi Edukasi Kesehatan Untuk Pencegahan Penyakit Ginjal. Optimal Untuk Negeri.",
          },
          {
            title: "Febyolla et al. (2025) — Faktor risiko gagal ginjal kronis",
            text: "Febyolla, C. L., Pardilawati, C. Y., Junando, M., & Damayanti, E. (2025). Article Review: Faktor Risiko Terjadinya Gagal Ginjal Kronik di Indonesia. Jurnal Farmasi Syifa, 3(1), 50–57.",
            url: "https://doi.org/10.63004/jfs.v3i1.646",
          },
          {
            title: "Kusmirah & Mukhaira (2026) — Konsumsi minuman manis dan pola makan remaja",
            text: "Kusmirah, & Mukhaira, I. (2026). Hubungan Konsumsi Minuman Manis SSB (Sugar Sweetened Beverages) dan Kebiasaan Makan dengan Kejadian Diabetes Melitus Tipe 2 pada Remaja SMK Jaya Buana. Jurnal Multidisiplin Ilmu, 5(3), 4457–4469.",
          },
          {
            title: "Mahmudah et al. (2025) — Pola makan tinggi garam dan hipertensi",
            text: "Mahmudah, T. A., Ningsih, W. T., & Nugrahaeni, W. T. (2025). Pola makan tinggi garam dengan kejadian hipertensi di wilayah kerja puskesmas Semanding. Jurnal Ilmu Kesehatan Mandira Cendikia, 4(10), 283–291.",
            url: "https://doi.org/10.70570/jikmc.v4i10.1962",
          },
          {
            title: "Nugroho & Agung (2024) — Konsumsi cairan untuk kesehatan ginjal",
            text: "Nugroho, I. A., & Agung, F. (2024). Adolescent Fluid Consumption in Maintaining Kidney and Urinary System Health. The 19th University Research Colloqium 2024 Universitas Muhammadiyah Surakarta, 152–157.",
            url: "https://www.repository.urecol.org/index.php/proceeding/article/view/2845",
          },
          {
            title: "Riska et al. (2023) — Penanganan edema pada pasien CKD",
            text: "Riska, W. M., Noor, M. A., Suyanto, & Wahyuningsih, I. S. (2023). Effect of The Combination of Ankle Pump Exercise And 30 Foot Elevation on Foot Edema in CKD Patients. Jurnal Keperawatan Sisthana, 8(1), 25–36.",
            url: "https://doi.org/10.55606/sisthana.v11i1",
          },
          {
            title: "Siregar (2020) — Manajemen komplikasi pasien hemodialisa",
            text: "Siregar, C. T. (2020). Buku Ajar Manajemen Komplikasi Pasien Hemodialisa (R. A. Ariga, Ed.). Deepublish.",
          },
          {
            title: "Siregar et al. (2023) — Edukasi gerakan remaja sayang ginjal",
            text: "Siregar, M. A., Kaban, A. R., Saftriani, A. M., & Hanim, H. (2023). Pemeriksaan Kesehatan Remaja dan Edukasi Gerakan Remaja Sayang Ginjal pada Siswa-Siswi di Perguruan Islam Modern Amanah Sekolah Menengah Pertama Tahfiz Qur’an. Segantang Lada: Jurnal Pengabdian Kesehatan, 1(2), 141–148.",
            url: "https://doi.org/10.53579/segantang.v1i2.140",
          },
          {
            title: "Haidar et al. (2025) — Faktor yang berhubungan dengan kecemasan pasien hemodialisa",
            text: "Haidar, A., Mardiana, N., & Fitri, N. (2025). Faktor-Faktor yang Berhubungan dengan Tingkat Kecemasan pada Pasien Hemodialisa. Jurnal Keperawatan Sisthana, 10(1), 73–82.",
            url: "https://doi.org/10.55606/sisthana.v10i1.1645",
          },
          {
            title: "WHO (2023) — Konsumsi buah dan sayuran",
            text: "World Health Organization (WHO). (2023). Increasing fruit and vegetable consumption to reduce the risk of noncommunicable diseases. World Health Organization.",
          },
          {
            title: "Yudyarto et al. (2026) — Faktor yang berkontribusi terhadap gagal ginjal kronis",
            text: "Yudyarto, H. E., Laksanano, G. S., & Nurcolis. (2026). Faktor-Faktor yang Berkontribusi terhadap Terjadinya Gagal Ginjal Kronis pada Usia Produktif di Rumah Sakit Umum Daerah Kardinah Tegal. Juru Rawat: Jurnal Update Keperawatan, 6(1), 311–320.",
            url: "https://doi.org/10.31983/juk.v5i1",
          },
        ].map((ref, index) => (
          <div
            key={index}
            className="rounded-xl border border-[#E2F1E9] bg-[#FAFFFC] p-3 md:p-4"
          >
            <p className="text-xs font-bold leading-5 text-[#27345C] md:text-sm">
              {index + 1}. {ref.title}
            </p>
            <p className="mt-2 text-xs leading-6 text-[#536581] md:text-sm md:leading-7">
              {ref.text}
            </p>
            {ref.url && (
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block break-all text-xs font-bold text-[#008F8C] underline hover:text-[#006B68] md:text-sm"
              >
                Buka sumber referensi ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </details>
      </section>

{/* TOMBOL POSTER & VIDEO */}
<section className="mx-auto max-w-6xl px-6 pb-12 md:px-12">
  <div className="rounded-[2rem] border-2 border-[#C9F3DF] bg-white p-6 text-center shadow-md md:p-9">
    <div className="text-4xl">🎬🖼️</div>

    <h2 className="mt-3 font-[var(--font-baloo)] text-xl font-extrabold text-[#008F61] md:text-2xl">
      Yuk, Lanjut Belajar!
    </h2>

    <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#536581] md:text-base">
      Lihat poster menarik dan video edukasi untuk menambah pengetahuanmu tentang kesehatan ginjal.
    </p>

    <a
      href="/poster-video-responden"
      className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#00C878] to-[#00BFFF] px-7 py-3 font-extrabold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
    >
      Lihat Poster & Video Edukasi →
    </a>
  </div>
</section>

        {/* FOOTER */}
        <footer className="mt-7 pb-4 text-center">
          <p className="text-[10px] font-bold text-[#82908B] sm:text-xs">
            KidneyCare — Happy kidneys, happy life! 💚
          </p>
        </footer>

    </main>
  );
}

