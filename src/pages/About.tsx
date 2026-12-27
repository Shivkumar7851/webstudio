
import {
  Check,
  Users,
  Star,
  Trophy,
} from "lucide-react";
import HowWeWork from "../components/HowWeWork";

const highlights = [
  {
    title: "Creative Design",
    description: "Beautiful and engaging experiences",
  },
  {
    title: "Clean Code",
    description: "Scalable and high-performance solutions",
  },
  {
    title: "On-Time Delivery",
    description: "Your time matters to us",
  },
  {
    title: "Dedicated Support",
    description: "Always here, even after launch",
  },
];

const stats = [
  {
    number: "500+",
    label: "Happy Clients",
    icon: Users,
    color: "text-blue-600",
  },
  {
    number: "200+",
    label: "Projects Delivered",
    icon: Star,
    color: "text-yellow-400",
  },
  {
    number: "99%",
    label: "Client Satisfaction",
    icon: Trophy,
    color: "text-blue-600",
  },
];

export default function About() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f4ff] via-white to-[#edf2ff] px-5 pb-8 pt-20 lg:px-10 lg:pb-10 lg:pt-24">

        {/* Background Decorations */}
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Hero Content */}
          <div className="relative z-10">

            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-300 bg-white/80 px-4 py-2 text-sm font-bold text-[#101c52] shadow-sm">
              <span className="h-0.5 w-4 bg-blue-600" />
              About Us
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#10183f] sm:text-5xl lg:text-[52px]">
              Building Digital
              <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                Experiences Together
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#17265e] sm:text-lg">
              We are a passionate team of designers, developers and
              strategists, dedicated to your success.
            </p>

          </div>

          {/* Hero Team Image */}
          <div className="relative">

            <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-violet-200/40 blur-2xl" />

            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
              alt="WebStudio team working together"
              className="relative h-[300px] w-full rounded-2xl object-cover shadow-sm sm:h-[380px] lg:h-[400px]"
            />

          </div>

        </div>
      </section>

      {/* ================= STATISTICS SECTION ================= */}
      <section className="bg-white px-5 pb-8 pt-2 lg:px-10 lg:pb-10">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 rounded-3xl border border-slate-100 bg-gradient-to-r from-[#f5f8ff] via-white to-[#f5f5ff] px-6 py-7 shadow-sm sm:grid-cols-3 sm:gap-0 sm:px-5">

          {stats.map((stat, index) => {
            const StatIcon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`flex items-center justify-center gap-5 ${
                  index !== 2
                    ? "sm:border-r sm:border-slate-200"
                    : ""
                }`}
              >

                <StatIcon
                  size={55}
                  strokeWidth={2.5}
                  fill={stat.icon === Star ? "currentColor" : "none"}
                  className={`shrink-0 ${stat.color}`}
                />

                <div>
                  <h3 className="text-3xl font-extrabold tracking-tight text-[#10183f] sm:text-4xl">
                    {stat.number}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[#17265e] sm:text-base">
                    {stat.label}
                  </p>
                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* ================= OUR STORY SECTION ================= */}
      <section className="bg-white px-5 py-8 lg:px-10 lg:py-10">

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Office Image */}
          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
              alt="Modern WebStudio office"
              loading="lazy"
              className="h-[350px] w-full rounded-2xl object-cover sm:h-[420px] lg:h-[470px]"
            />

          </div>

          {/* Story Content */}
          <div>

            <p className="text-sm font-bold uppercase tracking-wider text-violet-600">
              OUR STORY
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#10183f] sm:text-4xl">
              Our Story
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#17265e] sm:text-base">
              WebStudio was founded with a simple mission — to help
              businesses grow online with innovative web solutions.
              From startup to established brands, we're committed to
              delivering quality, creativity and measurable results.
            </p>

            {/* Company Highlights */}
            <div className="mt-7 space-y-5">

              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4"
                >

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Check size={24} strokeWidth={3.5} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-[#10183f]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#17265e]">
                      {item.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      <HowWeWork/>

      

      {/* ================= CALL TO ACTION ================= */}
      {/* <CTASection /> */}

    </>
  );
}
