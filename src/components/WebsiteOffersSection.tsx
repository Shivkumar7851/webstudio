import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Code2,
  FileText,
  GraduationCap,
  HeartPulse,
  Home,
  Layers,
  Scissors,
  ShoppingBag,
  Sparkles,
  Utensils,
} from "lucide-react";

interface OfferTheme {
  topBar: string;
  iconBox: string;
  badge: string;
  price: string;
  check: string;
  cta: string;
}

interface WebsiteOffer {
  id: number;
  badge: string;
  audience: string;
  title: string;
  description: string;
  price: string;
  priceNote: string;
  cta: string;
  href: string;
  icon: LucideIcon;
  theme: OfferTheme;
  features: string[];
}

const offers: WebsiteOffer[] = [
  {
    id: 1,
    badge: "Popular Choice",
    audience: "For local businesses",
    title: "Business Website",
    description:
      "Help customers discover your services and contact you online.",
    price: "₹10,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=business-website",
    icon: Building2,
    theme: {
      topBar: "from-violet-600 via-purple-600 to-indigo-600",
      iconBox: "bg-violet-50 text-violet-600 border-violet-100",
      badge: "bg-violet-50 text-violet-700 border-violet-200",
      price: "text-violet-600",
      check: "text-violet-600",
      cta: "from-violet-600 via-purple-600 to-indigo-500 shadow-violet-500/25",
    },
    features: [
      "Up to 7 pages",
      "Mobile-friendly design",
      "Services and contact forms",
      "WhatsApp integration",
      "Basic SEO setup",
    ],
  },
  {
    id: 2,
    badge: "Lowest Budget",
    audience: "For campaigns & leads",
    title: "Landing Page",
    description:
      "A focused page built to present one offer and generate enquiries.",
    price: "₹4,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=landing-page",
    icon: ArrowUpRight,
    theme: {
      topBar: "from-amber-500 via-orange-500 to-orange-600",
      iconBox: "bg-orange-50 text-orange-600 border-orange-100",
      badge: "bg-orange-50 text-orange-700 border-orange-200",
      price: "text-orange-500",
      check: "text-orange-500",
      cta: "from-amber-500 via-orange-500 to-amber-400 shadow-orange-500/25",
    },
    features: [
      "One custom-designed page",
      "Mobile-responsive layout",
      "Lead enquiry form",
      "WhatsApp call to action",
      "Basic on-page SEO",
    ],
  },
  {
    id: 3,
    badge: "Education",
    audience: "For coaching institutes",
    title: "Coaching Website",
    description:
      "Showcase courses, faculty, batches and admission information.",
    price: "₹11,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=coaching-website",
    icon: GraduationCap,
    theme: {
      topBar: "from-blue-600 via-indigo-600 to-blue-500",
      iconBox: "bg-blue-50 text-blue-600 border-blue-100",
      badge: "bg-blue-50 text-blue-700 border-blue-200",
      price: "text-blue-600",
      check: "text-blue-600",
      cta: "from-blue-600 via-blue-500 to-indigo-500 shadow-blue-500/25",
    },
    features: [
      "Up to 8 pages",
      "Courses and batch details",
      "Admission enquiry form",
      "Faculty and testimonial sections",
      "Domain for one year included",
    ],
  },
  {
    id: 4,
    badge: "Healthcare",
    audience: "For clinics & doctors",
    title: "Clinic Website",
    description:
      "Present your doctors, treatments, clinic timings and contact details.",
    price: "₹16,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=clinic-website",
    icon: HeartPulse,
    theme: {
      topBar: "from-teal-500 via-emerald-500 to-cyan-500",
      iconBox: "bg-teal-50 text-teal-600 border-teal-100",
      badge: "bg-teal-50 text-teal-700 border-teal-200",
      price: "text-teal-600",
      check: "text-teal-600",
      cta: "from-teal-500 via-emerald-500 to-cyan-500 shadow-teal-500/25",
    },
    features: [
      "Up to 10 pages",
      "Doctor and treatment profiles",
      "Appointment enquiry form",
      "Google Maps integration",
      "Domain and hosting for one year",
    ],
  },
  {
    id: 5,
    badge: "Beauty & Style",
    audience: "For salons & spas",
    title: "Salon Website",
    description:
      "Showcase your services, prices, work gallery and appointment options.",
    price: "₹16,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=salon-website",
    icon: Scissors,
    theme: {
      topBar: "from-pink-500 via-rose-500 to-fuchsia-500",
      iconBox: "bg-pink-50 text-pink-600 border-pink-100",
      badge: "bg-pink-50 text-pink-700 border-pink-200",
      price: "text-pink-600",
      check: "text-pink-600",
      cta: "from-pink-500 via-rose-500 to-fuchsia-500 shadow-pink-500/25",
    },
    features: [
      "Up to 10 pages",
      "Services and price list",
      "Photo gallery and offers",
      "WhatsApp booking enquiries",
      "Domain and hosting for one year",
    ],
  },
  {
    id: 6,
    badge: "Sell Online",
    audience: "For online stores",
    title: "E-commerce Website",
    description:
      "Take your products online with a convenient shopping experience.",
    price: "₹24,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=ecommerce-website",
    icon: ShoppingBag,
    theme: {
      topBar: "from-emerald-500 via-green-500 to-teal-500",
      iconBox: "bg-emerald-50 text-emerald-600 border-emerald-100",
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      price: "text-emerald-600",
      check: "text-emerald-600",
      cta: "from-emerald-500 via-green-500 to-emerald-400 shadow-emerald-500/25",
    },
    features: [
      "Product catalogue setup",
      "Shopping cart and checkout",
      "Payment gateway integration",
      "Order enquiry and notifications",
      "Mobile-friendly storefront",
    ],
  },
  {
    id: 7,
    badge: "Food Business",
    audience: "For restaurants & cafés",
    title: "Restaurant Website",
    description:
      "Display your menu, location, food photos and ordering options.",
    price: "₹12,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=restaurant-website",
    icon: Utensils,
    theme: {
      topBar: "from-rose-500 via-red-500 to-orange-500",
      iconBox: "bg-rose-50 text-rose-600 border-rose-100",
      badge: "bg-rose-50 text-rose-700 border-rose-200",
      price: "text-rose-600",
      check: "text-rose-600",
      cta: "from-rose-500 via-red-500 to-rose-400 shadow-rose-500/25",
    },
    features: [
      "Digital menu and food gallery",
      "Location and opening hours",
      "WhatsApp enquiry integration",
      "Reservation enquiry form",
      "Social media links",
    ],
  },
  {
    id: 8,
    badge: "Show Your Work",
    audience: "For freelancers & creators",
    title: "Portfolio Website",
    description:
      "Turn your work and experience into a professional online presence.",
    price: "₹7,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=portfolio-website",
    icon: Layers,
    theme: {
      topBar: "from-indigo-600 via-violet-600 to-blue-500",
      iconBox: "bg-indigo-50 text-indigo-600 border-indigo-100",
      badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
      price: "text-indigo-600",
      check: "text-indigo-600",
      cta: "from-indigo-600 via-violet-600 to-indigo-500 shadow-indigo-500/25",
    },
    features: [
      "Portfolio and project gallery",
      "About and experience sections",
      "Skills and services showcase",
      "Contact and enquiry form",
      "Social profile links",
    ],
  },
  {
    id: 9,
    badge: "Property Listings",
    audience: "For property businesses",
    title: "Real Estate Website",
    description:
      "Showcase properties, photos, locations and buyer enquiries.",
    price: "₹19,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=real-estate-website",
    icon: Home,
    theme: {
      topBar: "from-sky-500 via-cyan-500 to-blue-500",
      iconBox: "bg-sky-50 text-sky-600 border-sky-100",
      badge: "bg-sky-50 text-sky-700 border-sky-200",
      price: "text-sky-600",
      check: "text-sky-600",
      cta: "from-sky-500 via-cyan-500 to-sky-400 shadow-sky-500/25",
    },
    features: [
      "Property listing pages",
      "Photo galleries and key details",
      "Property enquiry forms",
      "Map and location integration",
      "Agent contact information",
    ],
  },
  {
    id: 10,
    badge: "Get More Enquiries",
    audience: "For service providers",
    title: "Service Business Website",
    description:
      "Explain your services and help potential customers reach you easily.",
    price: "₹9,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=service-business-website",
    icon: Sparkles,
    theme: {
      topBar: "from-amber-500 via-yellow-500 to-orange-500",
      iconBox: "bg-amber-50 text-amber-600 border-amber-100",
      badge: "bg-amber-50 text-amber-700 border-amber-200",
      price: "text-amber-600",
      check: "text-amber-600",
      cta: "from-amber-500 via-yellow-500 to-amber-400 shadow-amber-500/25",
    },
    features: [
      "Service and pricing sections",
      "Contact and quote request forms",
      "WhatsApp click-to-chat",
      "Service area and map details",
      "Mobile-responsive layout",
    ],
  },
  {
    id: 11,
    badge: "Share Your Ideas",
    audience: "For bloggers & publishers",
    title: "Blog & Content Website",
    description:
      "Publish articles, organise topics and build your online readership.",
    price: "₹12,999",
    priceNote: "starting price",
    cta: "Discuss My Website",
    href: "/contact?plan=blog-website",
    icon: FileText,
    theme: {
      topBar: "from-purple-600 via-fuchsia-600 to-violet-600",
      iconBox: "bg-purple-50 text-purple-600 border-purple-100",
      badge: "bg-purple-50 text-purple-700 border-purple-200",
      price: "text-purple-600",
      check: "text-purple-600",
      cta: "from-purple-600 via-fuchsia-600 to-purple-500 shadow-purple-500/25",
    },
    features: [
      "Blog layout and categories",
      "Article page design",
      "Search-friendly structure",
      "Social sharing links",
      "Basic SEO setup",
    ],
  },
  {
    id: 12,
    badge: "Made For You",
    audience: "For unique requirements",
    title: "Custom Website",
    description:
      "Have a specific idea? Let's plan a website around your business goals.",
    price: "Custom quote",
    priceNote: "based on your needs",
    cta: "Get a Custom Quote",
    href: "/contact?plan=custom-website",
    icon: Code2,
    theme: {
      topBar: "from-slate-700 via-slate-800 to-indigo-900",
      iconBox: "bg-slate-100 text-slate-700 border-slate-200",
      badge: "bg-slate-100 text-slate-700 border-slate-200",
      price: "text-slate-900",
      check: "text-slate-700",
      cta: "from-slate-700 via-slate-800 to-indigo-900 shadow-slate-500/25",
    },
    features: [
      "Custom feature planning",
      "Tailored design and layout",
      "Flexible scope and budget",
      "Third-party integrations",
      "Clear project quotation",
    ],
  },
];

const highlights: readonly string[] = [
  "Transparent pricing",
  "Custom-built websites",
  "Packages for every budget",
];

export default function WebsiteOffersSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [canPrev, setCanPrev] = useState<boolean>(false);
  const [canNext, setCanNext] = useState<boolean>(true);

  const updateScrollState = (): void => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);

    const firstCard = el.querySelector<HTMLElement>("[data-offer-card]");
    if (!firstCard) return;

    const styles = window.getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || "24") || 24;
    const step = firstCard.getBoundingClientRect().width + gap;
    const nextIndex = Math.min(
      offers.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step) + 1)
    );
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  const slideBy = (direction: -1 | 1): void => {
    const el = trackRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>("[data-offer-card]");
    const styles = window.getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || "24") || 24;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 360;
    const step = cardWidth + gap;

    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  const progressPercent = ((activeIndex + 1) / offers.length) * 100;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f3f2ff] via-[#f8f9ff] to-white px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      {/* Subtle ambient glows */}
      <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-sky-200/35 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-950 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
            Smart Website Solutions
          </div>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
            Your Budget. Your Business.
            <span className="block bg-gradient-to-r from-indigo-950 via-violet-800 to-indigo-900 bg-clip-text text-transparent">
              Your Website.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Every business deserves a great website. Choose a package that fits
            your goals and budget, or let us create a custom offer just for you.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
            {highlights.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-slate-500" strokeWidth={2.5} />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Carousel Subheader + Controls */}
        <div className="mt-14 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Explore Our Offers
            </p>
            <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Find the right website for you
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              disabled={!canPrev}
              aria-label="Previous website package"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              disabled={!canNext}
              aria-label="Next website package"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Sliding Track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {offers.map((offer) => {
            const Icon = offer.icon;

            return (
              <article
                key={offer.id}
                data-offer-card
                className="flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_36px_-18px_rgba(15,23,42,0.18)] transition-transform duration-300 hover:-translate-y-1 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                {/* Colored Top Accent Bar */}
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${offer.theme.topBar}`}
                />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  {/* Icon + Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${offer.theme.iconBox}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${offer.theme.badge}`}
                    >
                      {offer.badge}
                    </span>
                  </div>

                  {/* Audience + Title + Summary */}
                  <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    {offer.audience}
                  </p>
                  <h4 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-950">
                    {offer.title}
                  </h4>
                  <p className="mt-2 min-h-[42px] text-sm leading-relaxed text-slate-500">
                    {offer.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 border-b border-slate-100 pb-6">
                    <div
                      className={`text-3xl font-black tracking-tight sm:text-[34px] ${offer.theme.price}`}
                    >
                      {offer.price}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {offer.priceNote}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="mt-6 flex-1 space-y-3">
                    {offer.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm text-slate-600"
                      >
                        <Check
                          className={`h-4 w-4 shrink-0 ${offer.theme.check}`}
                          strokeWidth={2.5}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Gradient CTA */}
                  <a
                    href={offer.href}
                    className={`mt-8 flex w-full items-center justify-between rounded-2xl bg-gradient-to-r px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-105 ${offer.theme.cta}`}
                  >
                    <span>{offer.cta}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer Counter + Progress Bar + Swipe Hint */}
        <div className="mt-5 flex items-center gap-4 text-xs text-slate-400">
          <span className="shrink-0 font-semibold tabular-nums text-slate-600">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(offers.length).padStart(2, "0")}
          </span>

          <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-rose-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <span className="hidden shrink-0 sm:inline">
            Swipe or slide to explore
          </span>
        </div>
      </div>
    </section>
  );
}
