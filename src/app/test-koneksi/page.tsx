
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function TestKoneksi() {
  const [hasil, setHasil] = useState("Sedang menguji koneksi...");

  useEffect(() => {
    async function cekKoneksi() {
      const { error } = await supabase
        .from("materi")
        .select("id")
        .limit(1);

      if (error) {
        setHasil("Koneksi gagal: " + error.message);
      } else {
        setHasil("Koneksi Supabase berhasil! 🎉");
      }
    }

    cekKoneksi();
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FFF3D6] p-6">
      <div className="rounded-3xl bg-white p-10 text-center shadow-xl">
        <h1 className="mb-4 text-2xl font-bold text-[#27345C]">
          Tes Koneksi KidneyCare
        </h1>
        <p className="text-lg text-[#27345C]">{hasil}</p>
      </div>
    </main>
  );
}
