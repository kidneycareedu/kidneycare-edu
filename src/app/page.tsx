
import Image from "next/image";

const features = [
  {
    number: "01",
    title: "Materi",
    description: "Pelajari kesehatan ginjal melalui lima materi edukasi.",
    color: "from-[#E0F8E9] to-[#C9F0D9]",
    icon: "📚",
    accent: "#168052",
  },
  {
    number: "02",
    title: "Poster dan Video",
    description: "Jelajahi informasi kesehatan melalui poster dan video.",
    color: "from-[#E2F4FF] to-[#CDEAFF]",
    icon: "🎨",
    accent: "#087FA5",
  },
  {
    number: "03",
    title: "Mini Games",
    description: "Asah pengetahuanmu melalui permainan edukatif tentang kesehatan ginjal.",
    color: "from-[#FFF4D9] to-[#FFE7B5]",
    icon: "🧩",
    accent: "#A56A12",
  },
  {
    number: "04",
    title: "Contact Person",
    description: "Hubungi pengelola KidneyCare jika membutuhkan bantuan.",
    color: "from-[#FFE8F0] to-[#FBD5E5]",
    icon: "💌",
    accent: "#C02F78",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAFFF9] text-[#294B3B]">

      {/* NAVBAR */}
      <nav className="relative z-20 flex items-center justify-between border-b border-[#E5F1E8] bg-white/90 px-4 py-3 backdrop-blur-md sm:px-8 md:px-16 md:py-4">
        <a href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo-kidneycare.png"
            alt="Logo KidneyCare"
            width={180}
            height={70}
            className="h-auto w-10 object-contain sm:w-12"
          />
          <span className="text-xl font-black tracking-tight text-[#008C59] sm:text-2xl">
            KidneyCare<span className="text-[#FF9B58]">.</span>
          </span>
        </a>

        <a
          href="/login"
          className="rounded-full bg-[#00B875] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_4px_0_#008C59] transition hover:-translate-y-0.5 hover:bg-[#009F67] sm:px-6 sm:py-3 sm:text-sm"
        >
          Masuk / Daftar →
        </a>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#DDF9E9] via-[#E5F8FA] to-[#FFF3D3] px-4 py-12 sm:px-8 sm:py-16 md:px-16 md:py-24">

        <div className="pointer-events-none absolute -left-20 top-10 h-52 w-52 rounded-full bg-[#B5EFD0]/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#BCEEFF]/60 blur-3xl" />
        <div className="pointer-events-none absolute right-[42%] top-12 text-3xl text-[#E6B95D] opacity-60">✦</div>
        <div className="pointer-events-none absolute bottom-10 left-[8%] text-2xl text-[#48B98A] opacity-60">✧</div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-9 md:grid-cols-2 md:gap-12">

          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3 py-2 text-[10px] font-extrabold text-[#168052] shadow-sm sm:px-4 sm:text-sm">
              🌿 Happy kidneys, happy life!
            </span>

            <h1 className="mt-5 text-3xl font-black leading-[1.15] tracking-tight text-[#24513D] sm:text-4xl md:mt-6 md:text-6xl">
              Small Habits,
              <span className="mt-1 block text-[#00A968]">
                Big Impact
              </span>
              <span className="mt-1 block text-[#397F92]">
                on Your Kidney Health
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#557365] sm:text-base md:text-lg">
              Yuk, kenali ginjalmu dan mulai kebiasaan sehat untuk mencegah
              gagal ginjal kronis sejak remaja!
            </p>

            <a
              href="/login"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FF7958] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_5px_0_#D9573C] transition hover:-translate-y-1 hover:shadow-[0_7px_0_#D9573C] sm:px-7 sm:py-4 sm:text-base"
            >
              Yuk, Jelajahi KidneyCare!
              <span>→</span>
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-bold text-[#56816B] sm:text-sm">
              <span className="rounded-full bg-white/70 px-3 py-2">💚 Kenali ginjalmu</span>
              <span className="rounded-full bg-white/70 px-3 py-2">💧 Biasakan hidup sehat</span>
            </div>
          </div>

          {/* ILUSTRASI HERO */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute left-4 top-5 h-24 w-24 rounded-full bg-[#B5EFD0]/70 blur-2xl sm:h-36 sm:w-36" />
            <div className="absolute bottom-3 right-2 h-28 w-28 rounded-full bg-[#B9E9FF]/70 blur-2xl sm:h-40 sm:w-40" />

            <div className="relative overflow-hidden rounded-[2rem] border-[5px] border-white/90 bg-gradient-to-br from-white/90 to-[#E8FAEE]/90 p-5 shadow-[0_18px_50px_rgba(52,130,93,0.15)] sm:rounded-[2.5rem] sm:p-8">

              <div className="absolute -right-5 -top-6 h-24 w-24 rounded-full bg-[#DDF4E5] sm:h-32 sm:w-32" />
              <div className="absolute -bottom-8 -left-5 h-28 w-28 rounded-full bg-[#D9F1F7]" />

              <div className="relative flex min-h-[150px] flex-col items-center justify-center sm:min-h-[320px]">

                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-[#E2F7E9] shadow-inner sm:h-48 sm:w-48">
                  <span className="text-7xl drop-shadow-sm sm:text-9xl"><Image
  src="/images/logo-kidneycare.png"
  alt="Logo KidneyCare"
  width={280}
  height={280}
  className="h-64 w-64 object-contain"
/></span>
                </div>

                <div className="relative mt-5 rounded-2xl bg-white/90 px-5 py-3 text-center shadow-md sm:px-7">
                  <p className="text-sm font-black text-[#168052] sm:text-base">
                    Your kidney is your superhero!
                  </p>
                  <p className="mt-1 text-[10px] font-semibold text-[#71917D] sm:text-xs">
                    Let's keep it healthy! 🌿
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-1 left-0 h-5 w-full rounded-t-[50%] bg-[#FAFFF9] sm:h-8" />
      </section>

{/* MENGENAL KIDNEYCARE */}
<section className="relative px-4 py-14 sm:px-8 sm:py-20 md:px-16">

  <div className="pointer-events-none absolute right-0 top-12 text-6xl text-[#DDF1E4] opacity-70">✿</div>

  <div className="relative mx-auto max-w-5xl">
    <div className="overflow-hidden rounded-[2rem] border border-[#E1F0E5] bg-white p-6 shadow-[0_12px_40px_rgba(49,112,77,0.07)] sm:rounded-[2.5rem] sm:p-10 md:p-12">

      <span className="inline-flex rounded-full bg-[#E6F7EC] px-4 py-2 text-[10px] font-extrabold tracking-wider text-[#168052] sm:text-xs">
        🌿 MENGENAL KIDNEYCARE
      </span>

      <h2 className="mt-4 text-2xl font-black leading-tight text-[#176B4A] sm:text-3xl md:text-4xl">
        Apa itu KidneyCare?
      </h2>

      <p className="mt-5 text-justify text-xs leading-7 text-[#587064] sm:text-sm sm:leading-8">
        KidneyCare adalah website edukasi kesehatan yang dirancang khusus untuk remaja. Website ini menyajikan informasi mengenai gagal ginjal kronis, mulai dari pengertian, hingga upaya pencegahannya. Melalui materi yang menarik dan mudah dipahami, KidneyCare mengajak remaja untuk meningkatkan pengetahuan dan membangun kebiasaan sehat guna menjaga kesehatan ginjal sejak dini.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#E8F7ED] px-3 py-2 text-[10px] font-bold text-[#36865B] sm:text-xs">📖 Informasi kesehatan</span>
        <span className="rounded-full bg-[#E8F5FB] px-3 py-2 text-[10px] font-bold text-[#397F92] sm:text-xs">🌱 Kebiasaan sehat</span>
      </div>

    </div>
  </div>
</section>



      {/* PENTINGNYA KESEHATAN GINJAL */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF5DE] via-[#FFF9E9] to-[#EAF8ED] px-4 py-14 sm:px-8 sm:py-20 md:px-16">

        <div className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-[#FFE7B0]/50 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#CDEFD8]/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-5 rounded-[2.5rem] bg-white/60 rotate-3" />
            <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-white bg-white/70 p-5 shadow-xl sm:p-8">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#36865B]">KIDNEY HEALTH 🌿</span>
                <span className="text-xl">💚</span>
              </div>

              <Image
                src="/images/Ginjalku.png"
                alt="Ilustrasi menjaga kesehatan ginjal"
                width={600}
                height={500}
                className="mx-auto h-auto w-full max-w-[260px] object-contain sm:max-w-[330px]"
              />

              <div className="mt-3 rounded-2xl bg-[#E8F7ED] p-3 text-center">
                <p className="text-xs font-extrabold text-[#28734D] sm:text-sm">
                  Jaga ginjalmu mulai sekarang!
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <span className="inline-flex rounded-full bg-white/80 px-4 py-2 text-[10px] font-extrabold tracking-wider text-[#B77A2D] shadow-sm sm:text-xs">
              💛 PENTINGNYA KESEHATAN GINJAL
            </span>

            <h2 className="mt-4 text-2xl font-black leading-tight text-[#176B4A] sm:text-3xl md:text-4xl">
              Mengapa Kesehatan Ginjal Perlu Dijaga?
            </h2>

            <p className="mt-5 text-justify text-xs leading-7 text-[#5C6E61] sm:text-sm sm:leading-8">
              Ginjal bekerja tanpa henti untuk menjaga tubuh tetap sehat dengan menyaring zat sisa, membuang kelebihan cairan, dan menjaga keseimbangan berbagai zat dalam darah. Jika kesehatan ginjal tidak diperhatikan, fungsinya dapat menurun dan berisiko menyebabkan masalah kesehatan. Menjaga kesehatan ginjal sejak remaja melalui pola makan sehat, minum air putih yang cukup, rutin beraktivitas fisik, dan bijak menggunakan obat merupakan langkah sederhana untuk melindungi ginjal hingga masa mendatang.
            </p>

            <div className="mt-6 rounded-2xl border border-[#D8EBDD] bg-white/80 p-4 shadow-sm sm:p-5">
              <p className="text-sm font-black leading-relaxed text-[#168052] sm:text-base">
                🌱 Jaga ginjalmu hari ini, untuk masa depan yang lebih sehat!
              </p>
            </div>
          </div>
        </div>
      </section>

{/* FITUR KIDNEYCARE */}
<section className="relative overflow-hidden bg-[#F8FFF8] px-4 py-12 sm:px-8 sm:py-16 md:px-16">

  <div className="pointer-events-none absolute -left-16 top-20 h-48 w-48 rounded-full bg-[#DDF5E4]/70 blur-3xl" />
  <div className="pointer-events-none absolute -right-16 bottom-10 h-52 w-52 rounded-full bg-[#FFF0D1]/70 blur-3xl" />

  <div className="relative mx-auto max-w-7xl">

    <div className="mb-8 text-center sm:mb-10">
      <span className="inline-flex rounded-full bg-[#FFF0DC] px-4 py-2 text-[10px] font-extrabold tracking-wider text-[#C17C38] sm:text-xs">
        ✨ LET'S EXPLORE!
      </span>

      <h2 className="mt-4 text-2xl font-black text-[#176B4A] sm:text-3xl md:text-4xl">
        Jelajahi Fitur KidneyCare
      </h2>

      <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-[#6B8174] sm:text-sm">
        Temukan pengalaman belajar kesehatan ginjal yang menyenangkan!
      </p>

      <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#71D59A] to-[#8BD8E9]" />
    </div>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">

      {features.map((feature) => (
        <a
          key={feature.number}
          href="/login"
          className={`group relative flex min-h-[150px] flex-col overflow-hidden rounded-[1.5rem] border-2 border-white bg-gradient-to-br ${feature.color} p-4 shadow-[0_8px_25px_rgba(58,105,77,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(58,105,77,0.15)] sm:min-h-[205px] sm:rounded-[1.7rem] sm:p-5`}
        >
          <span className="absolute -right-5 -top-7 h-24 w-24 rounded-full bg-white/30 transition duration-300 group-hover:scale-125" />

          <div className="relative flex items-center justify-between">
            <span className="rounded-full bg-white/70 px-2.5 py-1 text-[9px] font-black tracking-wider text-[#668273]">
              FEATURE {feature.number}
            </span>

            <span className="text-3xl transition duration-300 group-hover:scale-125 group-hover:-rotate-6 sm:text-4xl">
              {feature.icon}
            </span>
          </div>

          <h3
            className="relative mt-4 text-base font-black sm:text-lg"
            style={{ color: feature.accent }}
          >
            {feature.title}
          </h3>

          <p className="relative mt-1.5 text-xs leading-relaxed text-[#596E61] sm:text-[13px]">
            {feature.description}
          </p>

          <div
            className="relative mt-auto flex items-center justify-between pt-4 text-xs font-extrabold"
            style={{ color: feature.accent }}
          >
            <span>Jelajahi fitur</span>
            <span className="transition group-hover:translate-x-1">→</span>
          </div>
        </a>
      ))}

    </div>
  </div>
</section>


      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-gradient-to-br from-[#087F58] via-[#079E70] to-[#299FB1] px-5 py-12 text-white sm:px-8 sm:py-16 md:px-16">

        <div className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-white/10" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">

            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo-kidneycare.png"
                  alt="Logo KidneyCare"
                  width={180}
                  height={70}
                  className="h-auto w-12 rounded-xl bg-white/90 p-1 object-contain sm:w-14"
                />
                <h2 className="text-2xl font-black sm:text-3xl">
                  KidneyCare 💚
                </h2>
              </div>

              <p className="mt-4 text-sm font-bold text-white">
                Happy kidneys, happy life!
              </p>

              <p className="mt-3 max-w-md text-xs leading-7 text-white/85 sm:text-sm">
                Edukasi kesehatan ginjal untuk membantu remaja mengenali dan mencegah gagal ginjal kronis.
              </p>
            </div>

            <div className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm sm:p-6">
              <p className="text-sm font-extrabold">Mulai perjalanan sehatmu! 🌱</p>
              <p className="mt-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                Kenali ginjalmu, pelajari cara menjaganya, dan bangun kebiasaan sehat sejak sekarang.
              </p>

              <a
                href="/login"
                className="mt-4 inline-flex rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#087F58] transition hover:-translate-y-0.5 hover:bg-[#E9FFF0] sm:text-sm"
              >
                Mulai Jelajahi →
              </a>
            </div>

          </div>

          <div className="my-8 border-t border-white/25" />

          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-[10px] text-white/80 sm:text-xs">
              2026 KidneyCare.
            </p>
            <p className="text-[10px] font-bold text-white/90 sm:text-xs">
              Made with 💚 for healthier kidneys.
            </p>
          </div>

        </div>
      </footer>

    </main>
  );
}
