
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.error || "Email atau password salah.");
        return;
      }

      const { error } = await supabase.auth.setSession({
        access_token: result.access_token,
        refresh_token: result.refresh_token,
      });

      if (error) {
        setMessage("Login gagal: " + error.message);
        return;
      }

      sessionStorage.setItem("kidneycare_session_id", result.session_id);

      window.location.href = "/dashboard-responden";
    } catch {
      setMessage("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border-2 border-[#E3EAE7] bg-white px-4 py-3 text-sm text-[#27345C] outline-none transition placeholder:text-[#A0AAB5] focus:border-[#00C878]";

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#E9FFB5] via-[#D8FFF0] to-[#B8F0FF] px-4 py-10 sm:px-6">
      {/* ORNAMEN BACKGROUND */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#B8ED00]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#00BFFF]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-[12%] top-[20%] h-20 w-20 rounded-full bg-[#FFDE00]/40 blur-xl" />

      <div className="relative mx-auto max-w-3xl">
        {/* LOGO KIDNEYCARE */}
        <div className="mb-7 flex justify-center">
          <Link href="/">
            <Image
              src="/images/logo-kidneycare.png"
              alt="KidneyCare"
              width={180}
              height={180}
              className="h-24 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* KOTAK LOGIN */}
        <div className="mx-auto w-full max-w-xl rounded-[2rem] border-4 border-white bg-[#FFFDF5] p-6 shadow-[0_15px_50px_rgba(39,52,92,0.12)] sm:p-10 md:p-12">
          {/* JUDUL */}
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-[#D9F9E9] px-4 py-2 text-xs font-black tracking-wider text-[#008C59]">
              LOGIN AKUN
            </span>

            <h1 className="mt-4 text-3xl font-black text-[#008C59] sm:text-4xl">
              Selamat Datang!
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-[#687487]">
              Masuk ke akunmu dan lanjutkan perjalanan sehat bersama KidneyCare.
            </p>
          </div>

          {/* FORM LOGIN */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                Email
              </label>

              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email yang didaftarkan"
                className={inputClass}
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password KidneyCare"
                  className={`${inputClass} pr-20`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#008C59]"
                >
                  {showPassword ? "Sembunyi" : "Lihat"}
                </button>
              </div>
            </div>

            {/* LUPA PASSWORD */}
            <div className="flex justify-end -mt-2">
              <Link
                href="/forgot-password"
                className="text-sm font-bold text-[#008C59] hover:underline"
              >
                Lupa Password?
              </Link>
            </div>

            {/* PESAN */}
            {message && (
              <p
                className="rounded-xl bg-[#FFF3D6] p-3 text-sm font-bold text-[#8A5B00]"
                role="status"
              >
                {message}
              </p>
            )}

            {/* TOMBOL MASUK */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-gradient-to-r from-[#00C878] to-[#00A968] px-6 py-4 text-base font-black text-white shadow-[0_6px_0_#008C59] transition hover:-translate-y-1 hover:shadow-[0_8px_0_#008C59] active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Masuk Sekarang 💚"}
            </button>
          </form>

          {/* LINK DAFTAR */}
          <p className="mt-7 text-center text-sm text-[#687487]">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="font-black text-[#008C59] hover:underline"
            >
              Daftar di sini
            </Link>
          </p>

          {/* KEMBALI KE BERANDA */}
          <div className="mt-5 text-center">
            <Link
              href="/"
              className="text-xs font-bold text-[#008C59] hover:underline"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>

        {/* FOOTER */}
        <p className="mt-7 text-center text-xs font-semibold text-[#536477]">
          KidneyCare — Happy kidneys, happy life! 💚
        </p>
      </div>
    </main>
  );
}
