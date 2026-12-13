
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { courses } from "@/lib/courses";

export default function FavoritesPage() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("studyhub-favorites");

    if (saved) {
      try {
        setFavoriteIds(JSON.parse(saved));
      } catch {
        setFavoriteIds([]);
      }
    }
  }, []);

  const favoriteCourses = courses.filter((course) =>
    favoriteIds.includes(course.id)
  );

  function removeFavorite(id: number) {
    const updated = favoriteIds.filter((item) => item !== id);

    setFavoriteIds(updated);
    localStorage.setItem(
      "studyhub-favorites",
      JSON.stringify(updated)
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-xl font-black text-white shadow-lg shadow-violet-200">
              S
            </span>

            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Study<span className="text-violet-600">Hub.</span>
            </span>
          </Link>

          <Link
            href="/"
            className="rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700"
          >
            ← Back to courses
          </Link>
        </div>
      </header>

      {/* Main content */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
            <span>✦</span>
            Your personal collection
          </span>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
            My Favorites{" "}
            <span className="text-violet-600">♥</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
            Your favorite courses, all in one place. Keep learning and
            take the next step toward your goals.
          </p>
        </div>

        {/* Section heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Saved courses
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Continue exploring your learning journey.
            </p>
          </div>

          <span className="rounded-full border border-violet-100 bg-white px-4 py-2 text-sm font-bold text-violet-700 shadow-sm">
            {favoriteCourses.length}{" "}
            {favoriteCourses.length === 1 ? "course" : "courses"}
          </span>
        </div>

        {/* Course cards */}
        {favoriteCourses.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favoriteCourses.map((course) => (
              <article
                key={course.id}
                className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-100/70"
              >
                <div
                  className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${course.color}`}
                >
                  <div className="absolute inset-0 bg-black/5 transition group-hover:bg-black/0" />

                  <span className="relative text-7xl drop-shadow-lg transition duration-300 group-hover:scale-110">
                    {course.icon}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-violet-700 shadow-sm backdrop-blur">
                    ♥ Saved
                  </span>
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-violet-600">
                    {course.category} · {course.level}
                  </span>

                  <h3 className="mt-3 text-lg font-extrabold leading-snug text-slate-900 transition group-hover:text-violet-700">
                    {course.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                    {course.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-lg font-extrabold text-violet-600">
                      {course.price}
                    </span>

                    <button
                      onClick={() => removeFavorite(course.id)}
                      className="rounded-full bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-600 transition hover:bg-rose-100 hover:text-rose-700"
                    >
                      ♥ Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="rounded-3xl border border-slate-100 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-violet-50 text-6xl text-violet-500">
              ♡
            </div>

            <h3 className="mt-7 text-2xl font-extrabold text-slate-900">
              No favorites yet
            </h3>

            <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
              Your collection is waiting for its first course.
              Explore our catalog and save the courses you love!
            </p>

            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              Explore Courses
              <span>→</span>
            </Link>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="text-xl font-extrabold text-white">
            Study<span className="text-violet-400">Hub.</span>
          </Link>

          <p className="text-center text-sm text-slate-400">
            © 2026 StudyHub. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-sm font-semibold text-violet-400 transition hover:text-violet-300"
          >
            Explore courses →
          </Link>
        </div>
      </footer>
    </main>
  );
}
