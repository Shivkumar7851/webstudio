
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface PageHeroProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
}

export default function PageHero({
  badge,
  title,
  highlight,
  description,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden px-5 py-20 text-center lg:py-28 bg-gradient-to-br from-[#f4f6ff] to-[#e6edff]">
      <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-purple-200/40 blur-3xl" />
      <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">
        <span className="inline-flex items-center rounded-full border border-violet-200 bg-white px-5 py-2 text-sm font-bold text-violet-700 shadow-sm">
          {badge}
        </span>

        <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          {title}
          <span className="block bg-gradient-to-r from-violet-600 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            {highlight}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1"
          >
            Get a Free Quote <ArrowRight size={17} />
          </Link>

          {/* <Link
            to="/work"
            className="rounded-full border border-violet-400 bg-white px-7 py-3.5 font-bold text-slate-800 transition hover:bg-violet-50"
          >
            Explore Our Work
          </Link> */}
        </div>
      </div>
    </section>
  );
}
