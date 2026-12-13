
export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-br from-violet-950 via-indigo-950 to-slate-950 px-6 py-24 text-white md:py-32"
    >
      {/* Background decorations */}
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left content */}
        <div>
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/10 px-5 py-2.5 text-sm text-violet-200 backdrop-blur">
            ✨ Your learning journey starts here
          </span>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Learn new skills.
            <span className="mt-2 block bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
              Build your future.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            Discover high-quality courses, explore new interests and take
            the next step towards your goals.
          </p>

          <a
            href="#courses"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-violet-500 px-8 py-4 font-bold text-white shadow-lg shadow-violet-500/30 transition duration-300 hover:-translate-y-1 hover:bg-violet-400 hover:shadow-violet-500/50"
          >
            Explore Courses <span>→</span>
          </a>

          <div className="mt-14 flex flex-wrap gap-10 border-t border-white/10 pt-8 text-sm text-slate-300">
            <div>
              <strong className="block text-3xl font-extrabold text-white">8+</strong>
              Courses
            </div>

            <div>
              <strong className="block text-3xl font-extrabold text-white">4</strong>
              Categories
            </div>

            <div>
              <strong className="block text-3xl font-extrabold text-white">100%</strong>
              Learning
            </div>
          </div>
        </div>

        {/* Right decorative card */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-violet-500/30 to-fuchsia-500/30 blur-2xl" />

          <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-7 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-violet-200">
                StudyHub Experience
              </span>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                Keep growing
              </span>
            </div>

            <div className="my-10 text-center">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-400 to-fuchsia-500 text-6xl shadow-xl shadow-violet-500/30">
                🎓
              </div>

              <h2 className="mt-7 text-2xl font-bold">
                Your future starts today
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Learn at your own pace. Discover your potential.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl">📚</div>
                <p className="mt-2 font-bold">Explore</p>
                <p className="mt-1 text-xs text-slate-400">New knowledge</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl">🚀</div>
                <p className="mt-2 font-bold">Grow</p>
                <p className="mt-1 text-xs text-slate-400">New opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
