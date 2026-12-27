
import { ArrowRight, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="px-5 py-16 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-purple-600 to-blue-600 px-7 py-16 text-center text-white sm:px-12">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-300/20 blur-2xl" />

        <div className="relative">
          <Rocket size={38} className="mx-auto mb-5" />

          <h2 className="text-3xl font-extrabold sm:text-5xl">
            Ready to Grow Your Business?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-violet-100">
            Let's build something amazing together. Get a professional website
            that helps your business stand out.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-violet-700 transition hover:bg-violet-50"
          >
            Let's Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
