
import type { Course } from "@/lib/courses";

type CourseCardProps = {
  course: Course;
  isFavorite: boolean;
  onFavorite: () => void;
  onDetails: () => void;
};

export default function CourseCard({
  course,
  isFavorite,
  onFavorite,
  onDetails,
}: CourseCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-violet-100 hover:shadow-2xl hover:shadow-violet-200/40">

      {/* Course cover */}
      <div
        className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${course.color}`}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

        <div className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-black/10 blur-2xl" />

        <span className="relative z-10 text-7xl drop-shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
          {course.icon}
        </span>

        {/* Favorite button */}
        <button
          onClick={onFavorite}
          aria-label={
            isFavorite ? "Remove from favorites" : "Add to favorites"
          }
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/80 text-2xl text-rose-500 shadow-lg backdrop-blur-md transition duration-300 hover:scale-110 hover:bg-white"
        >
          {isFavorite ? "♥" : "♡"}
        </button>

        {/* Category badge */}
        <span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
          {course.category}
        </span>
      </div>

      {/* Course information */}
      <div className="p-6">

        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            {course.level}
          </span>

          <span className="flex items-center gap-1 text-xs font-medium text-slate-400">
            <span>◷</span>
            {course.duration}
          </span>
        </div>

        <h3 className="mb-3 text-lg font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-violet-700">
          {course.title}
        </h3>

        <p className="mb-6 min-h-[72px] text-sm leading-6 text-slate-500">
          {course.description}
        </p>

        {/* Price and details */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div>
            <span className="block text-xs text-slate-400">
              Course price
            </span>

            <span className="mt-1 block text-lg font-extrabold text-violet-700">
              {course.price}
            </span>
          </div>

          <button
            onClick={onDetails}
            className="rounded-full bg-slate-950 px-5 py-3 text-xs font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-200"
          >
            View Details →
          </button>
        </div>

      </div>
    </article>
  );
}
