
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const posters = [
  { src: "/images/poster-1.png", title: "Poster 1" },
  { src: "/images/poster-2.png", title: "Poster 2" },
  { src: "/images/poster-3.png", title: "Poster 3" },
];

const videos = [
  { id: "Rz8tBB40VD0", title: "Video 1" },
  { id: "-E0Brk3Fy5s", title: "Video 2" },
  { id: "eyvU6Ddgcms", title: "Video 3" },
];

export default function PosterVideoRespondenPage() {
  const [selectedPoster, setSelectedPoster] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const sessionId = sessionStorage.getItem("kidneycare_session_id");
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!sessionId || !session?.access_token) {
          if (active) setCompleted(false);
          return;
        }

        const response = await fetch("/api/progres-poster-video", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            "x-session-id": sessionId,
          },
        });

        if (!response.ok) {
          if (active && response.status === 401) {
            setCompleted(false);
            sessionStorage.removeItem("kidneycare_session_id");
          }
          return;
        }

        const result = await response.json();

        if (active) {
          setCompleted(result.selesai ?? false);
        }
      } catch {
        if (active) setCompleted(false);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProgress();

    return () => {
      active = false;
    };
  }, []);

  async function handleCompletionChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const nextValue = e.target.checked;
    const sessionId = sessionStorage.getItem("kidneycare_session_id");

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!sessionId || !session?.access_token) {
      setCompleted(false);
      alert("Sesi login tidak ditemukan. Silakan login kembali.");
      return;
    }

    const response = await fetch("/api/progres-poster-video", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        session_id: sessionId,
        selesai: nextValue,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        setCompleted(false);
        sessionStorage.removeItem("kidneycare_session_id");
      }

      alert(result.error || "Gagal menyimpan progres.");
      return;
    }

    setCompleted(nextValue);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F2FFF8] text-[#27345C]">
      {/* HEADER */}
      <header className="flex items-center justify-between gap-3 border-b-4 border-white bg-white px-4 py-3 shadow-sm sm:px-7">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/logo-kidneycare.png"
            alt="Logo KidneyCare"
            width={100}
            height={100}
            className="h-10 w-10 object-contain"
          />

          <div>
            <h1 className="text-lg font-black text-[#008C59]">KidneyCare</h1>
            <p className="text-[10px] font-bold text-[#82908B]">
              Poster & Video Edukasi
            </p>
          </div>
        </div>

        <Link
          href="/dashboard-responden"
          className="rounded-xl bg-[#D9F9E9] px-3 py-2.5 text-xs font-black text-[#008C59] transition hover:bg-[#BFF2D9] sm:px-4"
        >
          ← Dashboard
        </Link>
      </header>

      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-[1.5rem] border-4 border-white bg-gradient-to-br from-[#D8F9E8] via-[#E9FFF5] to-[#DDF4FF] p-4 shadow-sm sm:p-6">
          <div className="pointer-events-none absolute -right-7 -top-7 h-24 w-24 rounded-full bg-white/40" />
          <div className="pointer-events-none absolute -bottom-8 right-20 h-20 w-20 rounded-full bg-[#B9F0D3]/50" />

          <div className="relative">
            <span className="inline-block rounded-full bg-white px-3 py-1.5 text-[10px] font-black tracking-wide text-[#00A968]">
              RUANG EDUKASI 🌱
            </span>

            <h2 className="mt-3 text-xl font-black leading-tight text-[#008C59] sm:text-3xl">
              Yuk, Kenali Kesehatan Ginjal! 💧
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-5 text-[#62796D] sm:text-sm sm:leading-6">
              Luangkan waktumu untuk melihat poster dan menonton video edukasi.
              Ada banyak hal menarik yang bisa kamu pelajari untuk menjaga
              ginjal tetap sehat!
            </p>
          </div>
        </section>

        {/* POSTER */}
        <section className="mt-7 sm:mt-9">
          <div className="mb-3">
            <h3 className="text-lg font-black text-[#008C59] sm:text-xl">
              🖼️ Poster Edukasi
            </h3>
            <p className="mt-1 text-xs text-[#82908B]">
              Klik poster untuk melihat lebih jelas.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {posters.map((poster, index) => (
              <button
                key={poster.src}
                type="button"
                onClick={() => setSelectedPoster(poster.src)}
                className="group overflow-hidden rounded-2xl border-2 border-white bg-white p-1.5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-3"
              >
                <div className="overflow-hidden rounded-xl bg-[#F4FFF8] sm:rounded-2xl">
                  <img
                    src={poster.src}
                    alt={poster.title}
                    width={300}
                    height={400}
                    className="aspect-[3/4] w-full object-contain transition group-hover:scale-[1.03]"
                  />
                </div>

                <div className="px-1 pb-1 pt-2 sm:px-2 sm:pt-3">
                  <h4 className="text-[10px] font-black text-[#27345C] sm:text-sm">
                    Poster {index + 1}
                  </h4>
                  <p className="mt-0.5 text-[9px] text-[#82908B] sm:text-xs">
                    Ketuk untuk zoom
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* VIDEO */}
        <section className="mt-8 sm:mt-10">
          <div className="mb-3">
            <h3 className="text-lg font-black text-[#1686B7] sm:text-xl">
              ▶️ Video Edukasi
            </h3>
            <p className="mt-1 text-xs text-[#82908B]">
              Yuk, pelajari kesehatan ginjal melalui video!
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {videos.map((video, index) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setSelectedVideo(video.id)}
                className="overflow-hidden rounded-2xl border-2 border-white bg-white p-1.5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-3"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-[#E8F7FF] sm:rounded-2xl">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={`Thumbnail video ${index + 1}`}
                    width={480}
                    height={360}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#1686B7] shadow-md sm:h-11 sm:w-11">
                      <span className="text-xs sm:text-lg">▶</span>
                    </div>
                  </div>
                </div>

                <div className="px-1 pb-1 pt-2 sm:px-2 sm:pt-3">
                  <h4 className="text-[10px] font-black text-[#27345C] sm:text-sm">
                    Video {index + 1}
                  </h4>
                  <p className="mt-0.5 text-[9px] text-[#82908B] sm:text-xs">
                    Video edukasi ginjal
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* POPUP VIDEO */}
        {selectedVideo && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 sm:p-6"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white p-2 shadow-2xl sm:rounded-3xl sm:p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="mb-2 ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F7FF] text-xl font-black text-[#1686B7] hover:bg-[#D5F0FF] sm:h-10 sm:w-10"
                aria-label="Tutup video"
              >
                ×
              </button>

              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black sm:rounded-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                  title="Video edukasi kesehatan ginjal"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* CHECKBOX PENYELESAIAN */}
        <section className="relative mt-8 overflow-hidden rounded-[1.5rem] border-4 border-white bg-gradient-to-br from-[#FFF5D9] to-[#FFE8F2] p-4 shadow-sm sm:mt-10 sm:rounded-[2rem] sm:p-6">
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40" />

          <div className="relative">
            <h3 className="text-lg font-black text-[#A87900] sm:text-xl">
              🌟 Penyelesaian Poster & Video
            </h3>

            <p className="mt-2 text-xs leading-5 text-[#8B7745] sm:text-sm sm:leading-6">
              Jika kamu sudah selesai mempelajari semua poster dan video,
              centang kotak di bawah ini, ya!
            </p>

            <label
              htmlFor="poster-video-completed"
              className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-2xl border-2 border-white bg-white/90 p-3.5 transition hover:bg-white sm:gap-3 sm:p-4"
            >
              <input
                id="poster-video-completed"
                name="poster-video-completed"
                type="checkbox"
                checked={completed}
                disabled={loading}
                onChange={handleCompletionChange}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#00B96B] sm:h-5 sm:w-5"
              />

              <span className="text-xs font-bold leading-5 text-[#27345C] sm:text-sm sm:leading-6">
                Saya telah melihat semua poster dan menonton semua video edukasi.
              </span>
            </label>

            {completed && (
              <div className="mt-3 rounded-xl border-2 border-white bg-white/80 p-3 text-center">
                <p className="text-sm font-black text-[#008C59] sm:text-base">
                  Yeay, hebat! Semua sudah selesai 🎉💚
                </p>
              </div>
            )}
          </div>
        </section>

        {/* AJAKAN MINI GAMES */}
        <section className="mt-8 rounded-[1.5rem] border-2 border-white bg-gradient-to-br from-[#E9E0FF] via-[#F4ECFF] to-[#DDF4FF] p-5 text-center shadow-sm sm:mt-10 sm:rounded-[2rem] sm:p-8">
          <div className="text-4xl">🎮🏰</div>

          <h3 className="mt-3 text-lg font-black text-[#7950B5] sm:text-2xl">
            Siap untuk Bermain?
          </h3>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-6 text-[#6B6280] sm:text-sm">
            Yuk, uji pengetahuanmu tentang kesehatan ginjal melalui permainan seru di KidneyCare!
          </p>

          <Link
            href="/mini-games"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#A45AFF] to-[#6C8CFF] px-7 py-3 text-sm font-black text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            Main Mini Games 🎮
          </Link>
        </section>

        {/* FOOTER */}
        <footer className="mt-7 pb-4 text-center">
          <p className="text-[10px] font-bold text-[#82908B] sm:text-xs">
            KidneyCare — Happy kidneys, happy life! 💚
          </p>
        </footer>
      </div>

      {/* POPUP POSTER */}
      {selectedPoster && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#27345C]/80 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedPoster(null)}
        >
          <div className="relative flex max-h-[94vh] max-w-4xl items-center justify-center">
            <button
              type="button"
              onClick={() => setSelectedPoster(null)}
              className="absolute -right-2 -top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#00B96B] text-lg font-black text-white shadow-lg sm:-right-3 sm:-top-3 sm:h-11 sm:w-11"
              aria-label="Tutup poster"
            >
              ×
            </button>

            <img
              src={selectedPoster}
              alt="Poster edukasi kesehatan ginjal"
              width={1200}
              height={1600}
              className="max-h-[90vh] max-w-full rounded-2xl border-4 border-white bg-white object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </main>
  );
}
