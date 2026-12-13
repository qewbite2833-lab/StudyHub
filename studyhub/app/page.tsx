
"use client";

import { useEffect, useState } from "react";
import { courses, type Course } from "@/lib/courses";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CourseList from "@/components/CourseList";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);

useEffect(() => {
  const savedFavorites = localStorage.getItem("studyhub-favorites");

  if (savedFavorites) {
    try {
      setFavorites(JSON.parse(savedFavorites));
    } catch {
      setFavorites([]);
    }
  }

  setFavoritesLoaded(true);
}, []);

useEffect(() => {
  if (favoritesLoaded) {
    localStorage.setItem(
      "studyhub-favorites",
      JSON.stringify(favorites)
    );
  }
}, [favorites, favoritesLoaded]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || course.category === category;
    return matchesSearch && matchesCategory;
  });

  function toggleFavorite(id: number) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Header favoritesCount={favorites.length} />

      <Hero />

<CourseList
  courses={filteredCourses}
  search={search}
  onSearchChange={setSearch}
  category={category}
  onCategoryChange={setCategory}
  favorites={favorites}
  onFavoriteToggle={toggleFavorite}
  onCourseDetails={setSelectedCourse}
/>

      
      {/* About Section */}
      <section
        id="about"
        className="relative overflow-hidden bg-white px-6 py-20 md:py-28"
      >
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-100/60 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="rounded-full bg-violet-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
              About StudyHub
            </span>

            <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
              Learn without limits.
              <span className="block text-violet-600">
                Grow without boundaries.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-500 md:text-lg">
              StudyHub helps you discover new skills, explore exciting
              subjects and build a better future through learning.
              Your next opportunity starts here.
            </p>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 transition hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-100/60">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
                📚
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                Explore Courses
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Discover courses in different categories and find
                something that matches your interests.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 transition hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-100/60">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
                ❤️
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                Save Favorites
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Keep your favorite courses in one place and
                return to them whenever you want.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 transition hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-100/60">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-100 text-3xl">
                🚀
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                Build Your Future
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Take the first step toward new knowledge,
                personal growth and exciting opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-12 text-slate-400">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <a
                href="/"
                className="text-2xl font-extrabold text-white"
              >
                Study<span className="text-violet-400">Hub.</span>
              </a>

              <p className="mt-4 max-w-sm text-sm leading-7">
                Discover new skills, explore courses and create
                your own path to success with StudyHub.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white">
                Quick Links
              </h3>

              <div className="mt-4 flex flex-col gap-3 text-sm">
                <a href="/" className="transition hover:text-violet-400">
                  Home
                </a>

                <a href="/#courses" className="transition hover:text-violet-400">
                  Courses
                </a>

                <a href="/favorites" className="transition hover:text-violet-400">
                  Favorites
                </a>

                <a href="/#about" className="transition hover:text-violet-400">
                  About
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white">
                Start Learning Today
              </h3>

              <p className="mt-4 text-sm leading-7">
                Every new skill is a step toward a better future.
                Start your learning journey with StudyHub.
              </p>

              <a
                href="/#courses"
                className="mt-5 inline-flex rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
              >
                Explore Courses →
              </a>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-7 text-center text-xs">
            © 2026 StudyHub. All rights reserved.
          </div>
        </div>
      </footer>


      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-dialog-title"
            className="w-full max-w-md rounded-2xl bg-white p-7 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-5xl">{selectedCourse.icon}</div>
            <h2 id="course-dialog-title" className="mt-4 text-2xl font-bold">
              {selectedCourse.title}
            </h2>
            <p className="mt-3 leading-7 text-slate-500">
              {selectedCourse.description}
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p>Category: {selectedCourse.category}</p>
              <p>Level: {selectedCourse.level}</p>
              <p>Duration: {selectedCourse.duration}</p>
              <p>Price: {selectedCourse.price}</p>
            </div>
            <button
              onClick={() => setSelectedCourse(null)}
              className="mt-7 w-full rounded-xl bg-violet-600 py-3 font-semibold text-white hover:bg-violet-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
