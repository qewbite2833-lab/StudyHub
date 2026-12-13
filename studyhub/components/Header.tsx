
type HeaderProps = {
  favoritesCount: number;
};

export default function Header({
  favoritesCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-violet-100/70 bg-white/85 shadow-sm shadow-slate-200/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="/#home"
          className="group flex shrink-0 items-center gap-2.5 text-2xl font-extrabold tracking-tight text-slate-900"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-xl text-white shadow-lg shadow-violet-200 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
            S
          </span>

          <span>
            Study<span className="text-violet-600">Hub.</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-100 bg-slate-50/80 p-1.5 md:flex">

          <a
            href="/#home"
            className="group flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-violet-700 shadow-sm transition duration-200 hover:bg-violet-50"
          >
            <span className="text-base">⌂</span>
            Home
          </a>

          <a
            href="/#courses"
            className="group flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-500 transition duration-200 hover:bg-white hover:text-violet-700 hover:shadow-sm"
          >
            <span className="text-base">▤</span>
            Courses
          </a>

          <a
            href="/favorites"
            className="group flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-500 transition duration-200 hover:bg-white hover:text-violet-700 hover:shadow-sm"
          >
            <span className="text-base">♡</span>
            Favorites
          </a>

          <a
            href="/#about"
            className="group flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-500 transition duration-200 hover:bg-white hover:text-violet-700 hover:shadow-sm"
          >
            <span className="text-base">✦</span>
            About
          </a>
        </nav>

        {/* Favorites button */}
        <a
          href="/favorites"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-300 sm:px-5"
        >
          <span className="text-lg transition-transform duration-300 group-hover:scale-125">
            ♥
          </span>

          <span className="hidden sm:inline">
            My Favorites
          </span>

          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white/20 px-1.5 text-xs font-extrabold">
            {favoritesCount}
          </span>
        </a>

      </div>
    </header>
  );
}
