
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import footerLogoImage from '../assets/footerLogoImage.png'
import { BsWhatsapp } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-5 pb-8 pt-14 text-white lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="text-2xl font-extrabold">
            <img
                src={footerLogoImage}
                alt="WebStudio Logo"
                className="h-20 w-auto object-contain sm:h-26 lg:h-28"
              />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            We design and develop modern websites that help businesses grow
            and succeed in the digital world.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              {
                Icon: BsWhatsapp,
                href: "https://wa.me/917851965084",
                label: "WhatsApp",
              },
              {
                Icon: FaFacebookF,
                href: "#",
                label: "Facebook",
              },
              {
                Icon: FaInstagram,
                href: "#",
                label: "Instagram",
              },
              {
                Icon: FaLinkedinIn,
                href: "#",
                label: "LinkedIn",
              },
              {
                Icon: FaXTwitter,
                href: "#",
                label: "Twitter",
              },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="rounded-full bg-slate-800 p-3 text-slate-300 transition hover:bg-violet-600 hover:text-white"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Quick Links</h3>
          <div className="space-y-3 text-sm text-slate-400">
            <Link className="block hover:text-violet-400" to="/">Home</Link>
            <Link className="block hover:text-violet-400" to="/services">Services</Link>
            <Link className="block hover:text-violet-400" to="/pricing">Pricing</Link>
            <Link className="block hover:text-violet-400" to="/about">About Us</Link>
            {/* <Link className="block hover:text-violet-400" to="/work">Our Work</Link> */}
            <Link className="block hover:text-violet-400" to="/faq">FAQ</Link>
            <Link className="block hover:text-violet-400" to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Our Services</h3>
          <div className="space-y-3 text-sm text-slate-400">
            <p>Business Website</p>
            <p>E-commerce Development</p>
            <p>WordPress Development</p>
            <p>Website Redesign</p>
            <p>Website Maintenance</p>
            <p>Landing Pages</p>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Let's Connect</h3>
          <p className="text-sm text-slate-400">shivkumarsuth@gmail.com</p>
          <p className="mt-3 text-sm text-slate-400">+91 7851965084</p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-bold hover:bg-violet-700"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-7 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Nirdhi. All rights reserved.
      </div>
    </footer>
  );
}
