
import {
  ArrowRight,
  PlayCircle,
  Zap,
  Rocket,
  Headphones,
  ShieldCheck,
  ThumbsUp,
  GraduationCap,
  Scissors,
  Utensils,
  House,
  Coffee,
} from "lucide-react";

import homePageImage from '../assets/homePageImage.png';

import { HiDesktopComputer, HiShoppingCart, HiUsers } from "react-icons/hi";
import { FaStar, FaWrench } from "react-icons/fa";
import { IoTrophy } from "react-icons/io5";
import { LiaWordpressSimple } from "react-icons/lia";
import { IoMdColorPalette } from "react-icons/io";
import { BsFillRocketTakeoffFill } from "react-icons/bs";
import { BiMovie } from "react-icons/bi";

const services = [
  {
    title: "Business Website",
    description: "Professional websites for your brand.",
    icon: HiDesktopComputer,
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  {
    title: "E-commerce Website",
    description: "Sell online with confidence.",
    icon: HiShoppingCart,
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    title: "WordPress Development",
    description: "Flexible, easy to manage and scalable.",
    icon: LiaWordpressSimple,
    bg: "bg-emerald-100",
    text: "text-emerald-500",
  },
  {
    title: "Website Redesign",
    description: "Give your old site a modern look.",
    icon: IoMdColorPalette,
    bg: "bg-orange-100",
    text: "text-orange-500",
  },
  {
    title: "Website Maintenance",
    description: "Keep your site secure and up to date.",
    icon: FaWrench,
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    title: "Landing Page",
    description: "High converting pages for better results.",
    icon: BsFillRocketTakeoffFill,
    bg: "bg-teal-100",
    text: "text-teal-500",
  },
];

const projects = [
  {
    title: "Brew & Bloom",
    category: "Cafe",
    icon: Coffee,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
    url: "https://premium-coffee-cafe-347.hostingersite.com/",
  },
  {
    title: "Quick Show",
    category: "Movie Ticket booking",
    icon: BiMovie,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    url: "https://quickshow-bay.vercel.app/",
  },
  {
    title: "Royal Salon",
    category: "Beauty & Wellness",
    icon: Scissors,
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900",
    url: "",
  },
  // {
  //   title: "Food Corner",
  //   category: "Restaurant",
  //   icon: Utensils,
  //   image:
  //     "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=900",
  //   url: "",
  // }
  
];

const stats = [
  {
    number: "500+",
    label: "Happy Clients",
    icon: HiUsers,
    color: "text-blue-500",
  },
  {
    number: "200+",
    label: "Projects Delivered",
    icon: FaStar,
    color: "text-yellow-300",
  },
  {
    number: "99%",
    label: "Client Satisfaction",
    icon: IoTrophy,
    color: "text-blue-600",
  },
];

const features = [
  {
    title: "24/7 Support",
    description: "Always Here",
    icon: Headphones,
    color: "text-blue-500",
  },
  {
    title: "Secure & Reliable",
    description: "Your Data, Our Priority",
    icon: ShieldCheck,
    color: "text-emerald-500",
  },
  {
    title: "Fast Loading",
    description: "Blazing Fast Performance",
    icon: Zap,
    color: "text-purple-600",
  },
  {
    title: "Affordable Pricing",
    description: "Best Value for Money",
    icon: ThumbsUp,
    color: "text-blue-500",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 flex items-center justify-center gap-2 text-sm font-bold text-violet-600">
      <span className="h-[3px] w-5 rounded-full bg-violet-600" />
      {children}
      <span className="h-[3px] w-5 rounded-full bg-violet-600" />
    </div>
  );
}

// ================= HERO SECTION =================

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white pt-20 sm:pt-24 lg:pt-16 bg-gradient-to-br from-[#f4f6ff] to-[#e6edff]">
      <div className="mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">

        {/* Hero Visual - First on mobile, right on desktop */}
        {/* Hero Visual */}
        <div className="order-1 flex h-80 w-full items-center justify-center overflow-visible sm:h-[450px] md:h-[520px] lg:order-2 lg:h-[680px]">
          <img
            src={homePageImage}
            alt="Website development"
            className="h-full w-full scale-160 object-contain sm:scale-160 lg:scale-140"
          />
        </div>

        {/* Hero Content - Second on mobile, left on desktop */}
        <div className="order-2 relative z-10 mx-auto w-full max-w-2xl pb-8 lg:order-1 lg:mx-10 lg:pb-0">

          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-bold text-slate-900 sm:mb-5 sm:px-4 sm:text-sm">
            <Zap size={17} className="shrink-0 fill-amber-400 text-amber-500" />
            #1 Website Development Agency
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
            Websites That Move
            <span className="block bg-gradient-to-r from-violet-600 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Your Business Forward
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
            Modern, high-performance websites for ambitious businesses.
            Strategy, design and development that deliver real results.
          </p>

          {/* Hero Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 sm:px-6 sm:text-base"
            >
              <Rocket size={18} />
              Get a Free Quote
              <ArrowRight size={17} />
            </a>

            <a
              href="#work"
              className="flex items-center justify-center gap-2 rounded-full border border-violet-500 px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-violet-50 sm:px-6 sm:text-base"
            >
              <PlayCircle size={20} />
              Watch Demo
            </a>
          </div>

          {/* Statistics */}
          <div className="mt-8 grid grid-cols-3 gap-2 sm:mt-9 sm:max-w-xl sm:gap-3">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center gap-1 text-center sm:flex-row sm:justify-start sm:gap-2 sm:text-left ${
                  index !== 2 ? "border-r border-gray-300" : ""
                }`}
              >
                <stat.icon className={`h-7 w-7 shrink-0 sm:h-10 sm:w-10 ${stat.color}`} />

                <div>
                  <h3 className="text-lg font-extrabold text-slate-950 sm:text-xl">
                    {stat.number}
                  </h3>

                  <p className="text-[9px] font-medium leading-tight text-slate-600 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

// ================= SERVICES SECTION =================

function Services() {
  return (
    <section id="services" className="bg-white px-4 py-10 sm:px-5 lg:px-10">
      <div className="mx-auto max-w-[1460px]">

        <SectionLabel>Our Services</SectionLabel>

        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          What We Offer
        </h2>

        <p className="mt-1 text-center text-sm text-slate-600 sm:text-base">
          Complete web solutions to help your business grow.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex flex-col items-center rounded-2xl border border-slate-100 bg-white px-4 py-5 text-center shadow-[0_5px_25px_rgba(30,50,100,0.07)] transition duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-xl"
            >
              <div className={`mb-3 rounded-2xl p-3 ${service.bg}`}>
                <service.icon size={30} className={service.text} />
              </div>

              <h3 className="text-base font-extrabold text-slate-950">
                {service.title}
              </h3>

              <p className="mt-1 min-h-10 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>

              <a
                href="#contact"
                className="mt-2 flex items-center gap-1 text-sm font-bold text-blue-600 transition group-hover:gap-2"
              >
                Learn More <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ================= PROJECTS SECTION =================

function Projects() {
  return (
    <section id="work" className="bg-white px-4 py-10 sm:px-5 lg:px-10">
      <div className="mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-6 lg:grid-cols-[0.95fr_3.05fr]">

        <div className="flex flex-col items-center justify-center">
          <SectionLabel>Our Latest Work</SectionLabel>

          <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Recent Projects
          </h2>

          <p className="mt-2 max-w-xs text-center text-sm leading-relaxed text-slate-600">
            A glimpse of our recent work. We create websites that make an impact.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-40 overflow-hidden">
                  <img
                    src={
                      project.url
                        ? `https://api.microlink.io/?url=${encodeURIComponent(
                            project.url
                          )}&screenshot=true&meta=false&embed=screenshot.url`
                        : project.image
                    }
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />

                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900">
                  {project.category}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <project.icon className="shrink-0 text-blue-600" size={21} />

                  <h3 className="truncate text-sm font-extrabold text-slate-950">
                    {project.title}
                  </h3>
                </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} website`}
                    className="shrink-0 rounded-full bg-blue-600 p-2 text-white transition hover:bg-violet-600"
                  >
                    <ArrowRight size={16} />
                  </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ================= FEATURES SECTION =================

function Features() {
  return (
    <section className="px-4 pb-10 pt-3 sm:px-5 lg:px-10">
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-5 rounded-3xl bg-gradient-to-r from-blue-50 via-violet-50 to-blue-50 px-6 py-7 sm:grid-cols-2 lg:grid-cols-4">

        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`flex items-center justify-center gap-4 ${
              index !== 3 ? "lg:border-r lg:border-slate-300" : ""
            }`}
          >
            <feature.icon size={34} className={feature.color} />

            <div>
              <h3 className="font-extrabold text-slate-900">
                {feature.title}
              </h3>

              <p className="text-xs text-slate-600">
                {feature.description}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

// ================= HOME PAGE =================

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Projects />
      <Features />
    </main>
  );
}
