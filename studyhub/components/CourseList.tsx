
"use client";

import type { Course } from "@/lib/courses";
import CourseCard from "@/components/CourseCard";

type CourseListProps = {
  courses: Course[];
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  favorites: number[];
  onFavoriteToggle: (id: number) => void;
  onCourseDetails: (course: Course) => void;
};

const categories = [
  "All",
  "Programming",
  "Design",
  "Marketing",
  "Business",
];

export default function CourseList({
  courses,
  search,
  onSearchChange,
  category,
  onCategoryChange,
  favorites,
  onFavoriteToggle,
  onCourseDetails,
}: CourseListProps) {
  return (
    <section
      id="courses"
      className="relative bg-slate-50 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700">
            Explore and learn
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Discover your next
            <span className="block text-violet-600">
              great opportunity.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            Find the knowledge you need, develop new skills
            and take the next step towards your goals.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-10 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm md:p-7">

          <label
            htmlFor="course-search"
            className="mb-3 block text-sm font-bold text-slate-800"
          >
            Find your perfect course
          </label>

          <div className="relative">
            <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-slate-400">
              ⌕
            </span>

            <input
              id="course-search"
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by course name..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-14 pr-5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div className="mt-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-slate-800">
                Browse by category
              </h3>

              <span className="text-xs text-slate-400">
                Choose your interest
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => onCategoryChange(item)}
                  className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                    category === item
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200"
                      : "border border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Available courses
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Choose a course and start learning today.
            </p>
          </div>

          <span className="rounded-full border border-violet-100 bg-white px-5 py-2.5 text-sm font-bold text-violet-700 shadow-sm">
            {courses.length} courses found
          </span>
        </div>

        {/* Course cards */}
        {courses.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                isFavorite={favorites.includes(course.id)}
                onFavorite={() => onFavoriteToggle(course.id)}
                onDetails={() => onCourseDetails(course)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-100 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-violet-50 text-4xl">
              🔎
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
              No courses found
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              We couldn't find any courses matching your search.
              Try another keyword or choose a different category.
            </p>

            <button
              onClick={() => {
                onSearchChange("");
                onCategoryChange("All");
              }}
              className="mt-7 rounded-full bg-violet-600 px-7 py-3 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-700"
            >
              Clear filters →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
