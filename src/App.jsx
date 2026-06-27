import MovieCard from "./components/MovieCard";

function App() {
  const movies = [
    {
      id: 1,
      title: "Langit Senja",
      year: 2024,
      rating: 8.7,
      genre: "Drama",
      duration: "1j 48m",
      poster: "from-emerald-300 via-teal-700 to-slate-950",
      accent: "bg-emerald-300",
      description:
        "Kisah mahasiswa yang mengejar impian, memahami keluarga, dan berani mengambil keputusan penting dalam hidupnya.",
    },
    {
      id: 2,
      title: "Kota Rahasia",
      year: 2023,
      rating: 8.4,
      genre: "Mystery",
      duration: "2j 05m",
      poster: "from-slate-300 via-slate-700 to-black",
      accent: "bg-cyan-300",
      description:
        "Seorang jurnalis muda menemukan petunjuk tersembunyi di balik kota modern yang menyimpan banyak rahasia.",
    },
    {
      id: 3,
      title: "Ruang Waktu",
      year: 2025,
      rating: 8.9,
      genre: "Sci-Fi",
      duration: "2j 12m",
      poster: "from-indigo-300 via-violet-800 to-slate-950",
      accent: "bg-violet-300",
      description:
        "Perjalanan waktu yang membawa tokohnya memahami bahwa setiap pilihan memiliki konsekuensi besar untuk masa depan.",
    },
    {
      id: 4,
      title: "Jejak Rasa",
      year: 2022,
      rating: 8.1,
      genre: "Family",
      duration: "1j 36m",
      poster: "from-orange-300 via-amber-800 to-slate-950",
      accent: "bg-orange-300",
      description:
        "Cerita hangat tentang keluarga yang menjaga warisan kuliner tradisional di tengah perubahan zaman modern.",
    },
    {
      id: 5,
      title: "Arah Pulang",
      year: 2024,
      rating: 8.6,
      genre: "Adventure",
      duration: "1j 55m",
      poster: "from-sky-300 via-cyan-800 to-slate-950",
      accent: "bg-sky-300",
      description:
        "Petualangan anak muda dalam mencari makna rumah, identitas, dan keberanian untuk memulai semuanya kembali.",
    },
    {
      id: 6,
      title: "Melodi Hujan",
      year: 2023,
      rating: 8.3,
      genre: "Romance",
      duration: "1j 42m",
      poster: "from-pink-300 via-rose-800 to-slate-950",
      accent: "bg-pink-300",
      description:
        "Dua orang bertemu lewat musik dan belajar bahwa setiap pertemuan memiliki waktu serta maknanya sendiri.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.20),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.18),transparent_28%),radial-gradient(circle_at_50%_100%,rgba(244,63,94,0.12),transparent_25%)]"></div>

      <section className="relative mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <nav className="mb-16 flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-300 text-xl font-black text-slate-950">
              S
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight">
                Sinemata
              </h1>
              <p className="text-xs font-medium text-slate-400">
                Movie Discovery App
              </p>
            </div>
          </div>

          <a
            href="#movies"
            className="rounded-full border border-white/10 px-5 py-2 text-sm font-semibold text-slate-300 transition hover:border-emerald-300 hover:text-emerald-300"
          >
            Collection
          </a>
        </nav>

        <header className="pb-16 pt-8">
          <div className="max-w-4xl">
            <h2 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Jelajahi Film Pilihan dengan Tampilan Katalog yang Modern
            </h2>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#movies"
                className="rounded-full bg-emerald-300 px-6 py-3 font-black text-slate-950 transition hover:bg-emerald-200"
              >
                Lihat Koleksi Film
              </a>

              <span className="rounded-full border border-white/10 bg-white/[0.06] px-6 py-3 font-bold text-slate-200">
                6 Film Tersedia
              </span>
            </div>
          </div>
        </header>

        <section id="movies" className="py-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">
                Movie Collection
              </p>

              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Rekomendasi Film
              </h2>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                title={movie.title}
                year={movie.year}
                rating={movie.rating}
                genre={movie.genre}
                poster={movie.poster}
                duration={movie.duration}
                description={movie.description}
                accent={movie.accent}
              />
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;