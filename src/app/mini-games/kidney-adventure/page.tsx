
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const fruits = [
  { id: 1, emoji: "🍎", name: "Apel", x: 0.13, y: 0.57 },
  { id: 2, emoji: "🍌", name: "Pisang", x: 0.29, y: 0.43 },
  { id: 3, emoji: "🍓", name: "Stroberi", x: 0.46, y: 0.59 },
  { id: 4, emoji: "🍉", name: "Semangka", x: 0.65, y: 0.39 },
  { id: 5, emoji: "🍊", name: "Jeruk", x: 0.81, y: 0.53 },
];

const terrain = [
  { x: 0, y: 0.79 },
  { x: 0.09, y: 0.77 },
  { x: 0.18, y: 0.67 },
  { x: 0.28, y: 0.70 },
  { x: 0.38, y: 0.82 },
  { x: 0.48, y: 0.83 },
  { x: 0.58, y: 0.73 },
  { x: 0.68, y: 0.63 },
  { x: 0.77, y: 0.67 },
  { x: 0.86, y: 0.78 },
  { x: 0.94, y: 0.69 },
  { x: 1, y: 0.67 },
];

const platforms = [
  { x: 0.31, y: 0.57, w: 0.105 },
  { x: 0.53, y: 0.52, w: 0.095 },
  { x: 0.73, y: 0.48, w: 0.10 },
];

function groundAt(x: number, width: number, height: number) {
  const ratio = Math.max(0, Math.min(1, x / width));

  for (let i = 0; i < terrain.length - 1; i++) {
    const a = terrain[i];
    const b = terrain[i + 1];

    if (ratio >= a.x && ratio <= b.x) {
      const t = (ratio - a.x) / (b.x - a.x);
      return (a.y + (b.y - a.y) * t) * height;
    }
  }

  return terrain[terrain.length - 1].y * height;
}

export default function KidneyAdventure() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const keys = useRef(new Set<string>());
  const activePointers = useRef(new Map<number, string>());
  const collectedRef = useRef<number[]>([]);
  const attemptIdRef = useRef<string | null>(null);
  const savedRef = useRef(false);

  const playerRef = useRef({
    x: 20,
    y: 0,
    vy: 0,
    grounded: false,
    platform: false,
  });

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playerPosition, setPlayerPosition] = useState({ x: 20, y: 0 });
  const [collected, setCollected] = useState<number[]>([]);
  const [message, setMessage] = useState("Ayo kumpulkan buah-buahan sehat!");
  const [showMessage, setShowMessage] = useState(true);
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
        game_slug: "kidney-adventure",
        score: totalPoin,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Gagal menyimpan hasil permainan.");
    }
  } catch (error) {
    savedRef.current = false;
    console.error("Gagal menyimpan hasil Kidney Adventure:", error);
  }
}

  const releasePointer = useCallback((pointerId: number) => {
    const key = activePointers.current.get(pointerId);
    if (!key) return;

    activePointers.current.delete(pointerId);

    const stillPressed = Array.from(activePointers.current.values()).includes(key);
    if (!stillPressed) keys.current.delete(key);
  }, []);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLButtonElement>, key: string) => {
      event.preventDefault();

      event.currentTarget.setPointerCapture(event.pointerId);
      activePointers.current.set(event.pointerId, key);
      keys.current.add(key);
    },
    []
  );

  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      releasePointer(event.pointerId);
    },
    [releasePointer]
  );

  const startAdventure = () => {
    attemptIdRef.current = null;
    savedRef.current = false;
    playerRef.current = {
      x: 20,
      y: 0,
      vy: 0,
      grounded: false,
      platform: false,
    };

    keys.current.clear();
    activePointers.current.clear();
    collectedRef.current = [];

    setPlayerPosition({ x: 20, y: 0 });
    setCollected([]);
    setFinished(false);
    setStarted(true);
    setMessage("Ayo kumpulkan buah-buahan sehat!");
    setShowMessage(true);
  };

  useEffect(() => {
    if (!started || finished) return;

    const scene = sceneRef.current;
    if (!scene) return;

    const width = scene.clientWidth;
    const height = scene.clientHeight;

    const playerWidth = Math.max(68, Math.min(width * 0.105, 112));
    const playerHeight = playerWidth * 1.12;

    const initialGround = groundAt(
      playerRef.current.x + playerWidth / 2,
      width,
      height
    );

    playerRef.current.y = initialGround - playerHeight;

    setPlayerPosition({
      x: playerRef.current.x,
      y: playerRef.current.y,
    });

    let animationFrame = 0;
    let previousTime = 0;

    const keyMap: Record<string, string> = {
      ArrowLeft: "left",
      ArrowRight: "right",
      ArrowUp: "jump",
      " ": "jump",
      ArrowDown: "down",
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const mapped = keyMap[event.key];

      if (mapped) {
        event.preventDefault();
        keys.current.add(mapped);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const mapped = keyMap[event.key];

      if (mapped) {
        keys.current.delete(mapped);
      }
    };

    const clearKeys = () => {
      keys.current.clear();
      activePointers.current.clear();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", clearKeys);

    const update = (time: number) => {
      const delta = previousTime
        ? Math.min((time - previousTime) / 16.67, 2)
        : 1;

      previousTime = time;

      const player = playerRef.current;

      const speed = Math.max(3.5, width * 0.0055) * delta;
      const gravity = height * 0.0024 * delta;
      const jumpPower = height * 0.035;

      const oldBottom = player.y + playerHeight;

      if (keys.current.has("left")) {
        player.x -= speed;
      }

      if (keys.current.has("right")) {
        player.x += speed;
      }

      player.x = Math.max(0, Math.min(width - playerWidth, player.x));

      if (keys.current.has("jump") && player.grounded) {
        player.vy = -jumpPower;
        player.grounded = false;
        player.platform = false;
      }

      if (keys.current.has("down") && player.platform) {
        player.y += 8 * delta;
        player.vy = 3;
        player.grounded = false;
        player.platform = false;
      }

      player.vy += gravity;
      player.y += player.vy * delta;

      const centerX = player.x + playerWidth / 2;
      const groundY = groundAt(centerX, width, height);

      let landed = false;

      // Pijakan kecil yang tersebar tidak beraturan.
      for (const platform of platforms) {
        const platformX = platform.x * width;
        const platformY = platform.y * height;
        const platformWidth = platform.w * width;

        const overlaps =
          player.x + playerWidth > platformX &&
          player.x < platformX + platformWidth;

        if (
          overlaps &&
          player.vy >= 0 &&
          oldBottom <= platformY + 8 &&
          player.y + playerHeight >= platformY &&
          !keys.current.has("down")
        ) {
          player.y = platformY - playerHeight;
          player.vy = 0;
          player.grounded = true;
          player.platform = true;
          landed = true;
          break;
        }
      }

      // Permukaan tanah naik-turun.
      if (
        !landed &&
        player.y + playerHeight >= groundY &&
        player.vy >= 0
      ) {
        player.y = groundY - playerHeight;
        player.vy = 0;
        player.grounded = true;
        player.platform = false;
        landed = true;
      }

      if (!landed) {
        player.grounded = false;
        player.platform = false;
      }

      // Mengambil buah.
      for (const fruit of fruits) {
        if (collectedRef.current.includes(fruit.id)) continue;

        const fruitX = fruit.x * width;
        const fruitY = fruit.y * height;
        const fruitSize = Math.max(34, width * 0.055);

        const hit =
          player.x + playerWidth > fruitX - fruitSize / 2 &&
          player.x < fruitX + fruitSize / 2 &&
          player.y + playerHeight > fruitY - fruitSize / 2 &&
          player.y < fruitY + fruitSize / 2;

        if (hit) {
          const next = [...collectedRef.current, fruit.id];

          collectedRef.current = next;
          setCollected(next);
          setMessage(`Yeay! ${fruit.name} berhasil dikumpulkan! 🍓`);
          setShowMessage(true);
        }
      }

      // Posisi karakter.
      setPlayerPosition({
        x: player.x,
        y: player.y,
      });

      // Garis akhir menuju istana.
      if (player.x + playerWidth >= width * 0.91) {
  if (collectedRef.current.length === fruits.length) {
    setFinished(true);
    void simpanHasil(collectedRef.current.length * 100);
    setMessage("Hebat! Kamu berhasil menyelesaikan petualangan! 💚");
        } else {
          setMessage("Ups! Kumpulkan semua buah dulu, ya!");
          setShowMessage(true);

          player.x = width * 0.91 - playerWidth - 2;
        }
      }

      animationFrame = requestAnimationFrame(update);
    };

    animationFrame = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", clearKeys);
    };
  }, [started, finished]);

  const terrainPoints = terrain
    .map((point) => `${point.x * 1000},${point.y * 600}`)
    .join(" ");

  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-[#e5f8ff] via-[#edffe8] to-[#fff5d9] px-4 py-6 text-[#31564a]">
      <div className="mx-auto max-w-6xl">

        {/* Navigasi */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <Link
            href="/mini-games"
            className="rounded-full border-2 border-white bg-white/80 px-4 py-2 text-sm font-bold shadow-sm transition hover:-translate-y-1"
          >
            ← Kembali ke Games
          </Link>

          <div className="rounded-full bg-white/80 px-4 py-2 text-sm font-extrabold shadow-sm">
            💚 Kidney Adventure
          </div>
        </div>

        {!started ? (
          /* HALAMAN PEMBUKA */
          <section className="relative flex min-h-[680px] flex-col items-center justify-center overflow-hidden rounded-[36px] border-[6px] border-white bg-gradient-to-b from-[#b9edff] via-[#e5fbdc] to-[#b9e58f] px-5 py-10 text-center shadow-xl sm:min-h-[740px] sm:px-10">

            {/* Dekorasi tanpa buah */}
            <div className="pointer-events-none absolute left-8 top-10 text-5xl opacity-70">
              ☁️
            </div>

            <div className="pointer-events-none absolute right-10 top-14 text-4xl">
              🌤️
            </div>

            <div className="pointer-events-none absolute bottom-8 left-8 text-5xl">
              🌼
            </div>

            <div className="pointer-events-none absolute bottom-10 right-10 text-5xl">
              🌳
            </div>

            {/* Semua konten utama berada di tengah */}
            <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">

              <div className="mb-4 inline-block rounded-full bg-white/85 px-5 py-2 text-sm font-extrabold text-[#4e9567] shadow-sm">
                🌿 MINI GAME PETUALANGAN
              </div>

              <h1 className="mb-3 text-4xl font-black tracking-tight text-[#27734e] sm:text-6xl">
                Kidney Adventure!
              </h1>

              <p className="mx-auto mb-7 max-w-xl text-base font-semibold leading-relaxed text-[#527765] sm:text-lg">
                Yuk, temani Kiddy dan Kiddo menjelajahi hutan!
                Kumpulkan buah-buahan sehat dan temukan jalan menuju istana.
              </p>

              {/* Kiddy dan Kiddo tepat di tengah */}
              <div className="mb-7 flex w-full flex-col items-center">
                <div className="flex h-52 w-52 items-center justify-center rounded-[32px] border-4 border-white bg-white/75 p-4 shadow-lg sm:h-60 sm:w-60">
                  <img
  src="/games-ikon/kiddy-kiddo-sad.png"
  alt="Kiddy dan Kiddo"
  width={240}
  height={240}
  className="h-full w-full object-contain"
/>
                </div>

                <span className="mt-3 rounded-full bg-white/85 px-5 py-2 font-extrabold text-[#50855e] shadow-sm">
                  Kiddy & Kiddo
                </span>
              </div>

              {/* Misi permainan */}
              <div className="mb-7 flex max-w-full flex-wrap items-center justify-center gap-2">
                <span className="rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-[#426d55]">
                  🧺 Kumpulkan buah
                </span>

                <span className="rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-[#426d55]">
                  🦘 Lompat rintangan
                </span>

                <span className="rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-[#426d55]">
                  🏰 Temukan istana
                </span>
              </div>

              {/* Tombol mulai */}
              <button
                onClick={startAdventure}
                className="rounded-full border-b-4 border-[#27734e] bg-[#42a96b] px-10 py-4 text-xl font-black text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#32965a] active:translate-y-1 active:border-b-0"
              >
                Mulai Petualangan! 🚀
              </button>
            </div>
          </section>
        ) : (
          /* ARENA PERMAINAN */
          <section className="relative">

            {/* Informasi misi */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-white bg-white/80 px-4 py-3 shadow-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#79a58b]">
                  Misi petualangan
                </p>

                <p className="font-extrabold text-[#34734f]">
                  Kumpulkan semua buah sehat!
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-[#e8f8d9] px-4 py-2 font-extrabold text-[#39794d]">
                🍎 {collected.length}/{fruits.length}
              </div>
            </div>

            {/* Area permainan */}
            <div
              ref={sceneRef}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border-[5px] border-white bg-gradient-to-b from-[#8ed9fa] via-[#d8f5d1] to-[#b4e18c] shadow-xl sm:aspect-[16/9]"
            >

              {/* Langit dan awan */}
              <div className="absolute left-[8%] top-[8%] text-4xl opacity-80 sm:text-6xl">
                ☁️
              </div>

              <div className="absolute left-[45%] top-[13%] text-3xl opacity-80 sm:text-5xl">
                ☁️
              </div>

              <div className="absolute right-[23%] top-[7%] text-4xl opacity-80 sm:text-6xl">
                ☁️
              </div>

              <div className="absolute right-[8%] top-[12%] text-3xl">
                ☀️
              </div>

              {/* Pepohonan */}
              <div className="absolute bottom-[18%] left-[3%] text-5xl sm:text-7xl">
                🌳
              </div>

              <div className="absolute bottom-[19%] left-[24%] text-4xl sm:text-6xl">
                🌲
              </div>

              <div className="absolute bottom-[19%] right-[27%] text-5xl sm:text-7xl">
                🌳
              </div>

              <div className="absolute bottom-[18%] right-[5%] text-4xl sm:text-6xl">
                🌲
              </div>

              {/* Bukit dan lembah */}
              <svg
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <polygon
                  points={terrainPoints + " 1000,600 0,600"}
                  fill="#91cf72"
                  stroke="#69b85d"
                  strokeWidth="8"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Pijakan */}
              {platforms.map((platform, index) => (
                <div
                  key={index}
                  className="absolute rounded-full border-b-[7px] border-[#8c5b37] bg-[#b77a49] shadow-md"
                  style={{
                    left: `${platform.x * 100}%`,
                    top: `${platform.y * 100}%`,
                    width: `${platform.w * 100}%`,
                    height: "13px",
                  }}
                >
                  <div className="absolute -top-2 left-0 h-3 w-full rounded-full bg-[#65b95b]" />
                </div>
              ))}

              {/* Buah yang harus dikumpulkan */}
              {fruits.map((fruit) => (
                <div
                  key={fruit.id}
                  className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-all ${
                    collected.includes(fruit.id)
                      ? "scale-0 opacity-0"
                      : "animate-bounce"
                  }`}
                  style={{
                    left: `${fruit.x * 100}%`,
                    top: `${fruit.y * 100}%`,
                    animationDuration: "2.2s",
                  }}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-white/90 text-2xl shadow-lg sm:h-14 sm:w-14 sm:text-3xl">
                    {fruit.emoji}
                  </div>
                </div>
              ))}

              {/* Istana tujuan */}
              <img
  src="/games-ikon/istana.png"
  alt="Istana tujuan"
  width={240}
  height={240}
  className="absolute bottom-[18%] right-[0%] z-10 h-[23%] w-[25%] object-contain sm:h-[32%] sm:w-[21%]"
/>

              {/* Kiddy dan Kiddo */}
              <img
  src={
    finished
      ? "/games-ikon/kiddy-kiddo-happy.png"
      : "/games-ikon/kiddy-kiddo-sad.png"
  }
  alt="Kiddy dan Kiddo"
  width={240}
  height={240}
  className="absolute z-20 object-contain drop-shadow-lg"
  style={{
    left: `${
      (playerPosition.x / (sceneRef.current?.clientWidth || 1)) * 100
    }%`,
    top: `${
      (playerPosition.y / (sceneRef.current?.clientHeight || 1)) * 100
    }%`,
    width: "11%",
    height: "auto",
    maxWidth: "112px",
    minWidth: "68px",
  }}
/>

              {/* Pesan permainan */}
              {showMessage && !finished && (
                <div className="absolute left-1/2 top-3 z-30 w-[88%] -translate-x-1/2 rounded-full border-2 border-white bg-white/90 px-3 py-2 text-center text-xs font-extrabold text-[#39794d] shadow-md sm:top-5 sm:w-auto sm:px-6 sm:text-sm">
                  {message}
                </div>
              )}

              {/* Layar kemenangan */}
              {finished && (
                <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#285b45]/60 p-4 backdrop-blur-sm">
                  <div className="w-full max-w-md rounded-[30px] border-4 border-white bg-[#fff9df] p-6 text-center shadow-2xl sm:p-8">

                    <div className="mb-2 text-6xl">🏆</div>

                    <h2 className="mb-2 text-3xl font-black text-[#388455]">
                      Yeay, Berhasil!
                    </h2>

                    <p className="mb-5 font-semibold leading-relaxed text-[#607b68]">
                      Kamu berhasil mengumpulkan semua buah dan sampai di istana!
                      Kiddy dan Kiddo bangga padamu! 💚
                    </p>

                    <button
                      onClick={startAdventure}
                      className="rounded-full bg-[#42a96b] px-7 py-3 font-extrabold text-white shadow-md transition hover:bg-[#32965a]"
                    >
                      Main Lagi ↻
                    </button>

                    <Link
                      href="/mini-games"
                      className="ml-2 inline-block rounded-full bg-[#e5f2dc] px-6 py-3 font-extrabold text-[#39794d]"
                    >
                      Keluar
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Kontrol hanya muncul setelah permainan dimulai */}
            {!finished && (
              <div className="mx-auto mt-4 flex max-w-xl items-center justify-between gap-3 rounded-[26px] border-2 border-white bg-white/80 p-3 shadow-md sm:px-7">

                {/* Kiri dan kanan */}
                <div className="flex gap-2 sm:gap-3">
                  <button
                    aria-label="Bergerak ke kiri"
                    onPointerDown={(e) => handlePointerDown(e, "left")}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onLostPointerCapture={handlePointerUp}
                    className="flex h-14 w-14 touch-none select-none items-center justify-center rounded-2xl border-b-4 border-[#7397c9] bg-[#a9d0ff] text-2xl font-black text-white shadow-md active:translate-y-1 active:border-b-0 sm:h-16 sm:w-16"
                  >
                    ◀
                  </button>

                  <button
                    aria-label="Bergerak ke kanan"
                    onPointerDown={(e) => handlePointerDown(e, "right")}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onLostPointerCapture={handlePointerUp}
                    className="flex h-14 w-14 touch-none select-none items-center justify-center rounded-2xl border-b-4 border-[#7397c9] bg-[#a9d0ff] text-2xl font-black text-white shadow-md active:translate-y-1 active:border-b-0 sm:h-16 sm:w-16"
                  >
                    ▶
                  </button>
                </div>

                {/* Turun dan lompat */}
                <div className="flex gap-2 sm:gap-3">
                  <button
                    aria-label="Turun dari pijakan"
                    onPointerDown={(e) => handlePointerDown(e, "down")}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onLostPointerCapture={handlePointerUp}
                    className="flex h-14 w-14 touch-none select-none items-center justify-center rounded-2xl border-b-4 border-[#a47cc4] bg-[#d2b1ed] text-2xl font-black text-white shadow-md active:translate-y-1 active:border-b-0 sm:h-16 sm:w-16"
                  >
                    ▼
                  </button>

                  <button
                    aria-label="Melompat"
                    onPointerDown={(e) => handlePointerDown(e, "jump")}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    onLostPointerCapture={handlePointerUp}
                    className="flex h-14 w-16 touch-none select-none items-center justify-center rounded-2xl border-b-4 border-[#d39b36] bg-[#ffc85c] text-sm font-black text-white shadow-md active:translate-y-1 active:border-b-0 sm:h-16 sm:w-20 sm:text-base"
                  >
                    LOMPAT
                  </button>
                </div>
              </div>
            )}

            <p className="mt-3 text-center text-xs font-semibold text-[#668a72]">
              Laptop: gunakan tombol ← → ↑ ↓ pada keyboard. HP: tahan tombol kontrol,
              kamu bisa memakai dua jari bersamaan!
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
