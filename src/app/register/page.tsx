
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    fullName: "",
    age: "",
    className: "",
    school: "SMAN 5 Surakarta",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setMessage("");

    // VALIDASI DATA
    if (
      !form.email.trim() ||
      !form.fullName.trim() ||
      !form.age ||
      !form.className ||
      !form.password ||
      !form.confirmPassword
    ) {
      setMessage("Lengkapi semua data pendaftaran terlebih dahulu.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email.trim())) {
      setMessage("Masukkan alamat email yang valid.");
      return;
    }

    const age = Number(form.age);

    if (!Number.isInteger(age) || age < 10 || age > 19) {
      setMessage("Usia harus berada dalam rentang 10–19 tahun.");
      return;
    }

    if (form.password.length < 8) {
      setMessage("Password minimal 8 karakter.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Password dan ulangi password belum cocok.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email: form.email.trim(),
        password: form.password,
        options: {
          data: {
            full_name: form.fullName.trim(),
            age: age,
            class_name: form.className,
            school: form.school,
          },
        },
      });

      if (error) {
        console.error("REGISTER ERROR:", error);
        setMessage("Pendaftaran gagal: " + error.message);
        return;
      }

      console.log("REGISTER BERHASIL");

      window.location.href = "/dashboard-responden";
    } catch (error) {
      console.error("REGISTER ERROR:", error);

      setMessage(
        "Terjadi kesalahan saat menghubungkan ke server. Periksa koneksi internet dan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full min-w-0 rounded-xl border-2 border-[#DCEFE5] bg-[#F8FCF9] px-4 py-3 text-sm text-[#27345C] outline-none transition placeholder:text-[#A1ADA7] focus:border-[#00C878] focus:bg-white";

  const passwordButtonClass =
    "absolute right-2 top-1/2 z-20 flex min-h-11 min-w-14 -translate-y-1/2 touch-manipulation items-center justify-center rounded-lg px-2 text-xs font-bold text-[#008C59] active:bg-[#D9F9E9]";

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#E6FFB8] via-[#FFF3D6] to-[#C8F5FF] px-4 py-8 sm:px-8 sm:py-12">

      {/* DEKORASI BACKGROUND */}
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-[#B8ED00]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-[#00BFFF]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#FF55A5]/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        {/* LOGO */}
        <div className="mb-7 flex justify-center">
          <Link href="/" className="inline-flex">
            <Image
              src="/images/logo-kidneycare.png"
              alt="Logo KidneyCare"
              width={230}
              height={90}
              priority
              className="h-auto w-44 object-contain sm:w-52"
            />
          </Link>
        </div>

        {/* FORM PENDAFTARAN */}
        <div className="mx-auto w-full max-w-3xl rounded-[2rem] border-4 border-white bg-[#FFFDF5] p-5 shadow-[0_15px_50px_rgba(39,52,92,0.12)] sm:p-10 md:p-12">

          <div className="mb-7">
            <span className="inline-block rounded-full bg-[#D9F9E9] px-4 py-2 text-xs font-black tracking-wider text-[#008C59]">
              PENDAFTARAN AKUN
            </span>

            <h2 className="mt-4 text-3xl font-black text-[#008C59] sm:text-4xl">
              Buat Akunmu!
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#687487]">
              Isi data dirimu dengan lengkap untuk bergabung bersama KidneyCare.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                Email
              </label>

              <input
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Masukkan email aktif"
                className={inputClass}
              />
            </div>

            {/* NAMA LENGKAP */}
            <div>
              <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                Nama Lengkap
              </label>

              <input
                type="text"
                name="fullName"
                autoComplete="name"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                className={inputClass}
              />
            </div>

            {/* USIA DAN KELAS */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                  Usia
                </label>

                <input
                  type="number"
                  name="age"
                  inputMode="numeric"
                  min="10"
                  max="19"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Usia"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                  Kelas
                </label>

                <select
                  name="className"
                  value={form.className}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Pilih kelas</option>
                  <option value="X 7">X 7</option>
                  <option value="X 8">X 8</option>
                  <option value="X 9">X 9</option>
                </select>
              </div>
            </div>

            {/* SMA */}
            <div>
              <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                SMA
              </label>

              <select
                name="school"
                value={form.school}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="SMAN 5 Surakarta">
                  SMAN 5 Surakarta
                </option>
              </select>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimal 8 karakter"
                  className={`${inputClass} pr-20`}
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className={passwordButtonClass}
                >
                  {showPassword ? "Sembunyi" : "Lihat"}
                </button>
              </div>
            </div>

            {/* ULANGI PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-extrabold text-[#27345C]">
                Ulangi Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Masukkan ulang password"
                  className={`${inputClass} pr-20`}
                />

                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? "Sembunyikan password"
                      : "Lihat password"
                  }
                  aria-pressed={showConfirmPassword}
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  className={passwordButtonClass}
                >
                  {showConfirmPassword ? "Sembunyi" : "Lihat"}
                </button>
              </div>
            </div>

            {/* PESAN */}
            {message && (
              <p
                className="rounded-xl bg-[#FFF3D6] p-3 text-sm font-bold leading-relaxed text-[#8A5B00]"
                role="alert"
                aria-live="polite"
              >
                {message}
              </p>
            )}

            {/* TOMBOL DAFTAR */}
            <button
              type="submit"
              disabled={loading}
              className="w-full touch-manipulation rounded-2xl bg-gradient-to-r from-[#00C878] to-[#00A968] px-6 py-4 text-base font-black text-white shadow-[0_6px_0_#008C59] transition hover:-translate-y-1 hover:shadow-[0_8px_0_#008C59] active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Sedang Mendaftarkan..."
                : "Daftar Sekarang 💚"}
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-[#687487]">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="font-black text-[#008C59] hover:underline"
            >
              Masuk di sini
            </Link>
          </p>

        </div>

        {/* FOOTER */}
        <p className="mt-7 text-center text-xs font-semibold text-[#536477]">
          © KidneyCare — Happy kidneys, happy life! 💚
        </p>

      </div>
    </main>
  );
}
