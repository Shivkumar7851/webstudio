
import {
  ArrowRight,
  Rocket,
} from "lucide-react";
import CTASection from "../components/CTASection";
import pricingPageImage from '../assets/pricingPageImage.png'
import WebsiteOffersSection from "../components/WebsiteOffersSection";


export default function Pricing() {
  return (
    <>
     {/* ================= HERO SECTION ================= */}
<section className="hidden relative overflow-hidden bg-gradient-to-br from-[#f4f6ff] to-[#e6edff] pt-20 sm:pt-24 lg:pt-16">
  {/* Subtle bluish ambient glow blobs */}
  {/* <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-300/25 blur-3xl"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl"
  /> */}

  <div className="relative z-10 mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">

    {/* Mobile-only Badge (above image on smaller screens) */}
    <div className="order-1 mx-auto w-full max-w-2xl lg:hidden">
      <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-2 text-xs font-bold text-slate-900 backdrop-blur-sm sm:px-4 sm:text-sm">
        <span className="h-0.5 w-5 bg-violet-600" />
        Our Pricing
      </div>
    </div>

    {/* Hero Visual - Below badge on mobile, right on desktop */}
    <div className="order-2 flex h-80 w-full items-center justify-center overflow-visible sm:h-[450px] md:h-[520px] lg:order-2 lg:h-[400px]">
      <img
        src={pricingPageImage}
        alt="Pricing crown illustration"
        className="h-full w-full scale-110 object-contain sm:scale-110 lg:scale-110 mix-blend-multiply"
      />
    </div>

    {/* Hero Content - Below image on mobile, left on desktop */}
    <div className="order-3 relative z-10 mx-auto w-full max-w-2xl pb-8 lg:order-1 lg:mx-10 lg:pb-0">

      {/* Desktop-only Badge */}
      <div className="-translate-y-40 mb-5 hidden max-w-full items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-sm font-bold text-slate-900 backdrop-blur-sm lg:inline-flex">
        <span className="h-0.5 w-5 bg-violet-600" />
        Our Pricing
      </div>

      {/* Heading */}
      <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
        Simple &amp; Transparent
        <span className="block bg-gradient-to-r from-violet-600 via-blue-500 to-purple-600 bg-clip-text text-transparent">
          Pricing
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
        Choose the perfect plan for your needs.
      </p>

    </div>
  </div>
</section>

    <WebsiteOffersSection/>


      {/* ================= CUSTOM PLAN CTA ================= */}
      <section className="bg-[#f9faff] px-5 pb-7 lg:px-10">

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 overflow-hidden rounded-3xl bg-gradient-to-r from-fuchsia-500 via-violet-600 to-blue-500 px-7 py-9 text-white shadow-lg sm:flex-row sm:px-12">

          {/* Background Decoration */}
          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-cyan-300/30 blur-2xl" />
          <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-purple-300/30 blur-2xl" />

          {/* Content */}
          <div className="relative flex items-center gap-5">

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Rocket size={60} strokeWidth={1.5} />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Need a Custom Plan?
              </h2>

              <p className="mt-2 text-sm text-white/90 sm:text-lg">
                Tell us your requirements and get a personalized quote.
              </p>
            </div>

          </div>

          {/* Contact Button */}
          <a
            href="/contact"
            className="relative inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-extrabold text-[#10183f] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
          >
            Contact Us
            <ArrowRight size={22} />
          </a>

        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <CTASection />

    </>
  );
}
