
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Scissors,
  Utensils,
  House,
  Code2,
  HeartPulse,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "Bright Academy",
    category: "Others",
    type: "Education Website",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1000",
    description: "A modern learning platform for students and teachers.",
    icon: GraduationCap,
    theme: "blue",
  },
  {
    title: "Royal Salon",
    category: "Business",
    type: "Salon Website",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000",
    description: "An elegant online presence for a beauty salon.",
    icon: Scissors,
    theme: "brown",
  },
  {
    title: "Food Corner",
    category: "Restaurant",
    type: "Restaurant Website",
    image:
      "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=1000",
    description: "An attractive food ordering and restaurant website.",
    icon: Utensils,
    theme: "orange",
  },
  {
    title: "Dream Properties",
    category: "Portfolio",
    type: "Real Estate Website",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    description: "A property discovery experience for modern buyers.",
    icon: House,
    theme: "blue",
  },
  {
    title: "TechVista",
    category: "Business",
    type: "Technology Website",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
    description: "Innovative digital solutions for growing businesses.",
    icon: Code2,
    theme: "dark",
  },
  {
    title: "Health Care",
    category: "Others",
    type: "Clinic Website",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1000",
    description: "A modern healthcare website for better patient care.",
    icon: HeartPulse,
    theme: "cyan",
  },
];

const categories = [
  "All",
  "Business",
  "E-commerce",
  "Portfolio",
  "Restaurant",
  "Others",
];

export default function Work() {
  const [active, setActive] = useState("All");

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f4f3ff] via-white to-[#e9eaff] px-5 pb-12 pt-20 lg:px-10 lg:pb-16 lg:pt-24">
        <div className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* Hero Content */}
          <div className="z-10">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-sm font-bold text-slate-900 shadow-sm">
              <span className="h-0.5 w-4 bg-violet-600" />
              Our Work
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-[#101c52] sm:text-6xl lg:text-7xl">
              Our Portfolio
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#15265f] sm:text-xl">
              Explore some of our successful projects across different
              industries.
            </p>
          </div>

          {/* Hero Project Previews */}
          <div className="relative mx-auto h-[370px] w-full max-w-[600px] sm:h-[450px]">
            <div className="absolute left-[2%] top-[23%] z-10 w-[48%] -rotate-[9deg] overflow-hidden rounded-xl border-4 border-white bg-white shadow-2xl transition hover:z-30 hover:rotate-0">
              <img
                src={projects[1].image}
                alt="Royal Salon Website"
                className="h-52 w-full object-cover sm:h-64"
              />
              <div className="bg-white p-3">
                <p className="font-bold text-slate-900">Royal Salon</p>
                <p className="text-xs text-slate-500">Beauty & Lifestyle</p>
              </div>
            </div>

            <div className="absolute left-[32%] top-[2%] z-20 w-[48%] rotate-[-5deg] overflow-hidden rounded-xl border-4 border-white bg-white shadow-2xl transition hover:rotate-0">
              <img
                src={projects[4].image}
                alt="TechVista Website"
                className="h-52 w-full object-cover sm:h-64"
              />
              <div className="bg-white p-3">
                <p className="font-bold text-slate-900">TechVista</p>
                <p className="text-xs text-slate-500">Technology Solutions</p>
              </div>
            </div>

            <div className="absolute right-0 top-[24%] z-0 w-[43%] rotate-[8deg] overflow-hidden rounded-xl border-4 border-white bg-white shadow-2xl transition hover:z-30 hover:rotate-0">
              <img
                src={projects[2].image}
                alt="Food Corner Website"
                className="h-48 w-full object-cover sm:h-56"
              />
              <div className="bg-white p-3">
                <p className="font-bold text-slate-900">Food Corner</p>
                <p className="text-xs text-slate-500">Restaurant Website</p>
              </div>
            </div>

            <div className="absolute bottom-0 left-[30%] z-30 w-[48%] rotate-[4deg] overflow-hidden rounded-xl border-4 border-white bg-white shadow-2xl">
              <img
                src={projects[3].image}
                alt="Dream Properties Website"
                className="h-36 w-full object-cover sm:h-44"
              />
              <div className="bg-white p-2">
                <p className="font-bold text-slate-900">Dream Properties</p>
              </div>
            </div>

            <div className="absolute left-[12%] top-[8%] h-5 w-5 rounded-full bg-violet-400 blur-[1px]" />
            <div className="absolute right-[5%] top-[8%] h-4 w-4 rounded-full bg-sky-400" />
          </div>
        </div>
      </section>

      {/* PORTFOLIO SECTION */}
      <section className="bg-[#f8faff] px-5 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          {/* Category Filters */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={`rounded-full border px-7 py-3 text-sm font-bold transition-all duration-300 ${
                  active === category
                    ? "border-violet-600 bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200"
                    : "border-slate-200 bg-white text-slate-800 hover:border-violet-400 hover:text-violet-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <article
                  key={project.title}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-100"
                >
                  {/* Website Preview */}
                  <div className="relative h-60 overflow-hidden sm:h-64">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Website Preview Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/30" />

                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <ProjectIcon size={21} />
                        <span className="text-sm font-bold">
                          {project.title}
                        </span>
                      </div>

                      <span className="rounded-full bg-white/20 p-2 backdrop-blur-md">
                        <ExternalLink size={17} />
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 max-w-[85%] text-white">
                      <h3 className="text-2xl font-bold leading-tight">
                        {project.title === "Bright Academy"
                          ? "Better Learners Brighter Tomorrows"
                          : project.title === "Royal Salon"
                          ? "Beauty Beyond Trends"
                          : project.title === "Food Corner"
                          ? "Good Food Brighter Days"
                          : project.title === "Dream Properties"
                          ? "Modern Living A Brighter Tomorrow"
                          : project.title === "TechVista"
                          ? "Innovative Solutions for a Smarter Tomorrow"
                          : "Your Health Our Priority"}
                      </h3>
                      <p className="mt-2 text-sm text-white/90">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#101c52]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-medium text-[#17265e]">
                        {project.type}
                      </p>
                    </div>

                    <button
                      aria-label={`View ${project.title} project`}
                      className="rounded-full p-2 text-violet-600 transition-all duration-300 hover:bg-violet-100 hover:translate-x-1"
                    >
                      <ArrowRight size={23} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <p className="py-16 text-center text-lg text-slate-500">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#f8faff] px-5 pb-10 lg:px-10">
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-700 to-[#071c60] px-7 py-9 text-white shadow-xl sm:flex-row sm:px-10">
          <div className="absolute -right-10 -top-20 h-52 w-52 rounded-full bg-white/10 blur-2xl" />

          <div className="relative flex items-center gap-5">
            <div className="text-5xl font-black text-cyan-300">W</div>
            <div>
              <h2 className="text-xl font-extrabold sm:text-2xl">
                Ready to Grow Your Business?
              </h2>
              <p className="text-sm text-white/80 sm:text-base">
                Let's build something amazing together.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="relative inline-flex items-center gap-3 rounded-full bg-white px-8 py-3 font-bold text-[#101c52] transition hover:-translate-y-1 hover:shadow-xl"
          >
            Contact Us
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </>
  );
}
