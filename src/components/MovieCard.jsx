function MovieCard({
  title,
  year,
  rating,
  genre,
  duration,
  description,
  poster,
  accent,
}) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] shadow-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.09] hover:shadow-2xl">
      <div className={`relative h-72 overflow-hidden bg-gradient-to-br ${poster}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_22%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.18),transparent_28%)]"></div>

        <div className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-black text-slate-950 shadow-md">
          ⭐ {rating}
        </div>

        <div className="absolute right-5 top-5 rounded-full border border-white/25 bg-black/20 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {duration}
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-5 pt-24">
          <span
            className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-black text-slate-950 ${accent}`}
          >
            {genre}
          </span>

          <h3 className="text-2xl font-black tracking-tight text-white">
            {title}
          </h3>

          <p className="mt-1 text-sm font-medium text-slate-300">
            {year}
          </p>
        </div>
      </div>

      <div className="p-5">
        <p className="min-h-20 text-sm leading-6 text-slate-300">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Status
            </p>
            <p className="text-sm font-bold text-emerald-300">
              Sinemata Pick
            </p>
          </div>

          <button className="rounded-full bg-white px-5 py-2 text-sm font-black text-slate-950 transition hover:bg-emerald-300">
            Detail
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;