
import { supabase } from "./supabase";

async function testConnection() {
  const { data, error } = await supabase
    .from("materi")
    .select("id")
    .limit(1);

  if (error) {
    console.error("Koneksi Supabase gagal:", error.message);
    return;
  }

  console.log("Koneksi Supabase berhasil!", data);
}

testConnection();
