
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const kategoriValid = [
  "Kritik",
  "Saran",
  "Pertanyaan",
  "Kendala penggunaan website",
];

export async function POST(request: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Konfigurasi Supabase belum tersedia.");

      return NextResponse.json(
        { message: "Konfigurasi server belum lengkap." },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
      },
    });

    const body = await request.json();

    const nama =
      typeof body.nama === "string" ? body.nama.trim() : "";

    const kategori =
      typeof body.kategori === "string" ? body.kategori : "";

    const pesan =
      typeof body.pesan === "string" ? body.pesan.trim() : "";

    if (!kategoriValid.includes(kategori)) {
      return NextResponse.json(
        { message: "Kategori tidak valid." },
        { status: 400 }
      );
    }

    if (!pesan || pesan.length > 2000) {
      return NextResponse.json(
        { message: "Pesan wajib diisi dan maksimal 2000 karakter." },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("kritik_saran")
      .insert([
        {
          nama: nama || null,
          kategori,
          pesan,
        },
      ]);

    if (error) {
      console.error("Gagal menyimpan pesan:", error);

      return NextResponse.json(
        { message: "Pesan gagal dikirim. Silakan coba lagi." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Pesan berhasil dikirim!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Kesalahan API:", error);

    return NextResponse.json(
      { message: "Terjadi kesalahan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
