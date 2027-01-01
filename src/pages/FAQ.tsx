
import { useState } from "react";
import {
  Plus,
  Minus,
  Phone,
  Mail,
  MapPin,
  ArrowRight
} from "lucide-react";
import {FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube} from 'react-icons/fa6'
import faqPageImage from '../assets/faqPageImage.png'
import planeImage from '../assets/planeImageFaq.png'

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "A standard business website usually takes around 2–4 weeks. More complex websites and e-commerce projects may require additional time depending on the design and functionality.",
  },
  {
    q: "Do you provide domain and hosting?",
    a: "Yes. We can help you purchase and configure your domain name and hosting plan so your website can go live smoothly.",
  },
  {
    q: "Can I get a refund?",
    a: "Refund eligibility depends on the project agreement, work completed and payment terms. Please contact our team to discuss your specific situation.",
  },
  {
    q: "Will my website be mobile responsive?",
    a: "Absolutely! We build responsive websites that work smoothly on smartphones, tablets, laptops and desktop screens.",
  },
  {
    q: "Do you offer SEO services?",
    a: "Yes. We provide SEO-friendly website development, on-page optimization, metadata setup and other search engine optimization services.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const subject = encodeURIComponent("Website Inquiry from " + name);
  const body = encodeURIComponent(
    "Name: " + name + "\n\nMessage: " + message
  );

  window.location.href =
    `mailto:hello@webstudio.com?subject=${subject}&body=${body}`;
};

  return (
    <>
      {/* ================= HERO SECTION ================= */}

<section className="relative overflow-hidden bg-white pt-20 sm:pt-24 lg:pt-16 bg-gradient-to-br from-[#f4f6ff] to-[#e6edff]">
  <div className="mx-auto grid max-w-[1460px] grid-cols-1 items-center gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">

    {/* Mobile-only Badge */}
    <div className="order-1 mx-auto w-full max-w-2xl lg:hidden">
      <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-bold text-slate-900 sm:px-4 sm:text-sm">
        <span className="h-0.5 w-5 bg-violet-600" />
        FAQ
      </div>
    </div>

    {/* Hero Visual */}
    <div className="order-2 flex h-80 w-full items-center justify-center overflow-visible sm:h-[450px] md:h-[520px] lg:order-2 lg:h-[680px]">
      <img
        src={faqPageImage}
        alt="Frequently asked questions illustration"
        className="h-full w-full scale-110 object-contain sm:scale-110 lg:scale-110"
      />
    </div>

    {/* Hero Content */}
    <div className="order-3 relative z-10 mx-auto w-full max-w-2xl pb-8 lg:order-1 lg:mx-10 lg:pb-0">

      {/* Desktop-only Badge */}
      <div className="-translate-y-40 mb-5 hidden max-w-full items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-bold text-slate-900 lg:inline-flex">
        <span className="h-0.5 w-5 bg-violet-600" />
        FAQ
      </div>

      {/* Heading */}
      <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
        Frequently Asked
        <span className="block bg-gradient-to-r from-violet-600 via-blue-500 to-purple-600 bg-clip-text text-transparent">
          Questions
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
        Find answers to common questions about our services,
        process and more.
      </p>

      {/* Additional Content */}
      <div className="mt-7 space-y-5 sm:mt-8">

        <p className="max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
          Have questions? We're here to make things simple. Explore our
          helpful answers to learn more about how we work, what we offer,
          and how we can help bring your ideas to life.
        </p>

        {/* Quick Information */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">

          <div className="flex items-start gap-3 rounded-xl border border-violet-100 bg-white/70 p-3 sm:p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16h6m-9 4 1.5-3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-3l-3 3H6Z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Quick Answers
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Simple answers to your common questions.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-white/70 p-3 sm:p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Save Your Time
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Find the information you need faster.
              </p>
            </div>
          </div>

        </div>

        {/* Support Message */}
        {/* <div className="flex items-center gap-3 border-t border-violet-200/70 pt-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h8m-8 4h5m-9 5 1.5-3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-3l-3 3H6Z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Still have questions?
            </h3>
            <p className="text-xs leading-5 text-slate-500 sm:text-sm">
              Our team is always happy to help you find the right answers.
            </p>
          </div>
        </div> */}

      </div>
    </div>
  </div>
</section>


      {/* ================= FAQ AND CONTACT SECTION ================= */}
      <section className="bg-[#f7f9ff] px-5 py-8 lg:px-10 lg:py-10">

        <div className="mx-auto grid max-w-7xl items-stretch gap-5 lg:grid-cols-[1.55fr_1fr]">

          {/* LEFT SIDE - FAQ + CONTACT FORM */}
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">

            {/* FAQ Accordion */}
            <div className="space-y-3">

              {faqs.map((faq, index) => (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    openIndex === index
                      ? "border-violet-300 shadow-md shadow-violet-50"
                      : "border-slate-200 shadow-sm hover:border-violet-200"
                  }`}
                >

                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={openIndex === index}
                  >

                    <span className="font-bold text-[#10183f] sm:text-lg">
                      {faq.q}
                    </span>

                    <span className="shrink-0 text-violet-700">
                      {openIndex === index ? (
                        <Minus size={23} strokeWidth={2.5} />
                      ) : (
                        <Plus size={23} strokeWidth={2.5} />
                      )}
                    </span>

                  </button>

                  {openIndex === index && (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}

                </div>
              ))}

            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >

              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-blue-200 bg-white px-4 py-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <div className="mt-4">
                <textarea
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="w-full resize-none rounded-xl border border-blue-200 bg-white px-4 py-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <div className="mt-4 flex justify-center">

                <button
                  type="submit"
                  className="inline-flex w-full max-w-xs items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  Send Message
                  <ArrowRight size={21} />
                </button>

              </div>

            </form>

          </div>

          {/* RIGHT SIDE - GET IN TOUCH */}
          <div className="relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-sm sm:p-9">

            {/* Contact Heading */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#10183f] sm:text-4xl">
                Get In Touch
              </h2>

              <p className="mt-4 text-xl leading-relaxed text-[#17265e] sm:text-2xl">
                Have a project in mind?
                <br />
                Let's talk!
              </p>
            </div>

            {/* Contact Details */}
            <div className="mt-7 space-y-4">

              <a
                href="tel:+917851965084"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
                  <Phone size={24} fill="currentColor" />
                </span>

                <span className="font-medium text-[#17265e] transition group-hover:text-violet-600">
                  +91 78519 65084
                </span>
              </a>

              <a
                href="mailto:shivkumarsuth@gmail.com"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 transition group-hover:bg-violet-100">
                  <Mail size={24} />
                </span>

                <span className="break-all font-medium text-[#17265e] transition group-hover:text-violet-600">
                  shivkumarsuth@gmail.com
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <MapPin size={25} fill="currentColor" />
                </span>

                <span className="font-medium text-[#17265e]">
                  Taranagar, Rajasthan, India
                </span>
              </div>

            </div>

            {/* Divider */}
            <div className="my-7 border-t border-slate-200" />

            {/* Social Media */}
            <div className="flex flex-wrap items-center gap-4">

              {[
                {
                  icon: FaInstagram,
                  url: "https://instagram.com",
                  label: "Instagram",
                },
                {
                  icon: FaYoutube,
                  url: "https://youtube.com",
                  label: "YouTube",
                },
                {
                  icon: FaFacebookF,
                  url: "https://facebook.com",
                  label: "Facebook",
                },
                {
                  icon: FaLinkedinIn,
                  url: "https://linkedin.com",
                  label: "LinkedIn",
                },
              ].map((social) => {
                const SocialIcon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f0f3ff] text-[#10183f] transition hover:-translate-y-1 hover:bg-violet-100 hover:text-violet-600"
                  >
                    <SocialIcon size={23} />
                  </a>
                );
              })}

            </div>

            {/* Paper Plane Illustration */}
          <div
            className="relative mt-auto flex min-h-[210px] w-full items-center justify-center overflow-hidden bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${planeImage})`,
            }}
          >
          </div>

          </div>

        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      {/* <CTASection /> */}

    </>
  );
}
