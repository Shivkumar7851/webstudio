import { ArrowRight } from "lucide-react";
import { BsFillRocketTakeoffFill } from "react-icons/bs";
import { FaWrench } from "react-icons/fa";
import { HiDesktopComputer, HiShoppingCart } from "react-icons/hi";
import { IoMdColorPalette } from "react-icons/io";
import { LiaWordpressSimple } from "react-icons/lia";
import { Link } from "react-router-dom";
import servicePageImage from "../assets/servicesPageImage.png";
import servicePageImage2 from "../assets/rocket_Image.png";

const services = [
  {
    icon: HiDesktopComputer,
    title: "Business Website",
    description: "Professional websites for your brand.",
    color: "blue",
    bg: "bg-blue-100",
    text: "text-blue-500",
  },
  {
    icon: HiShoppingCart,
    title: "E-commerce Website",
    description: "Sell online with confidence.",
    color: "purple",
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    icon: LiaWordpressSimple,
    title: "WordPress Development",
    description: "Flexible, easy to manage and scalable.",
    color: "blue",
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  {
    icon: IoMdColorPalette,
    title: "Website Redesign",
    description: "Give your old site a modern look.",
    color: "purple",
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    icon: FaWrench,
    title: "Website Maintenance",
    description: "Keep your site secure and up to date.",
    color: "purple",
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    icon: BsFillRocketTakeoffFill,
    title: "Landing Page",
    description: "High-converting pages for better results.",
    color: "teal",
    bg: "bg-teal-100",
    text: "text-teal-500",
  },
];

function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f4f6ff] to-[#e6edff] pt-20 sm:pt-24 lg:pt-16">
      <div className="mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">

        {/* Mobile-only Badge (above image on smaller screens) */}
        <div className="order-1 mx-auto w-full max-w-2xl lg:hidden">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-bold text-slate-900 sm:px-4 sm:text-sm">
            <span className="h-0.5 w-5 bg-violet-600" />
            Our Services
          </div>
        </div>

        {/* Hero Visual - Below badge on mobile, right on desktop */}
        <div className="order-2 flex h-80 w-full items-center justify-center overflow-visible sm:h-[450px] md:h-[520px] lg:order-2 lg:h-[680px]">
          <img
            src={servicePageImage}
            alt="Our services illustration"
            className="h-full w-full scale-110 object-contain sm:scale-110 lg:scale-110"
          />
        </div>

        {/* Hero Content - Below image on mobile, left on desktop */}
        <div className="order-3 relative z-10 mx-auto w-full max-w-2xl pb-8 lg:order-1 lg:mx-10 lg:pb-0">

          {/* Desktop-only Badge */}
          <div className="-translate-y-40 mb-5 hidden max-w-full items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-bold text-slate-900 lg:inline-flex">
            <span className="h-0.5 w- bg-violet-600" />
            Our Services
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
            Our{" "}
            <span className=" bg-gradient-to-r from-violet-600 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Services
            </span>
          </h1>

          {/* Subtitle */}
          {/* Additional Description */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            We combine creativity, modern technology, and strategic thinking to
            transform your ideas into powerful digital experiences. Whether you're
            launching a new business or upgrading your existing platform, we're here
            to help you every step of the way.
          </p>

          {/* Service Highlights */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              "Custom Website Development",
              "Modern UI/UX Design",
              "Web Application Development",
              "Digital Solutions & Support",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                  ✓
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-700"
            >
              Get Started
              <span>→</span>
            </a>

            {/* <a
              href="#services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition-colors hover:text-violet-600"
            >
              Explore Our Services
              <span>↓</span>
            </a> */}
          </div>

          {/* Bottom Trust Message */}
          {/* <div className="mt-7 flex items-center gap-3 border-t border-violet-200 pt-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
              🚀
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                Turning Ideas Into Reality
              </p>
              <p className="text-xs text-slate-500">
                Creative thinking. Smart technology. Meaningful results.
              </p>
            </div>
          </div> */}

        </div>
      </div>
    </section>
  );
}


function ServiceCards() {
  return (
    <section className="bg-gradient-to-b from-blue-50/50 to-white px-5 pb-10 pt-5 lg:px-10 lg:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-6 py-7 text-center shadow-[0_5px_20px_rgba(30,64,175,0.07)] transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
            >
              {/* Icon */}
              <div
                className={`mb-4 flex h-20 w-20 items-center justify-center rounded-full ${service.bg} transition duration-300 group-hover:scale-110`}
              >
                <service.icon size={42} className={service.text} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-2 max-w-[260px] text-base leading-relaxed text-slate-700">
                {service.description}
              </p>

              {/* Link */}
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 font-bold text-blue-600 transition-all hover:gap-3 hover:text-violet-700"
              >
                Learn More <ArrowRight size={19} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomRequirement() {
  return (
    <section className="bg-white px-5 pb-7 pt-5 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center overflow-hidden rounded-3xl bg-gradient-to-r from-blue-50 via-violet-50 to-indigo-100 md:flex-row">
        {/* Illustration */}
        <div
          className="relative flex h-52 w-full items-center justify-center bg-contain bg-center bg-no-repeat md:h-64 md:w-[40%]"
          style={{
            backgroundImage: `url(${servicePageImage2})`,
          }}
        />

        {/* CTA Content */}
        <div className="relative z-10 w-full px-6 pb-9 text-center md:w-[60%] md:px-8 md:py-8 md:text-left">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Have a Custom Requirement?
          </h2>

          <p className="mt-2 text-base leading-relaxed text-slate-700 sm:text-lg">
            Get a tailored solution for your unique business needs.
          </p>

          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-violet-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            Discuss Your Project <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <main>
      <ServicesHero />
      <ServiceCards />
      <CustomRequirement />
    </main>
  );
}
