
import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  // { name: "Work", path: "/work" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full px-4 transition-all duration-300 lg:px-10 ${
        !scrolled ? "bg-white/70 backdrop-blur-md" : ""
      }`}
    >
      <nav
        className={`relative mx-auto flex max-w-[1460px] items-center justify-between transition-all duration-300 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        {/* Logo */}
        {!scrolled && (
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <span className="bg-gradient-to-r from-blue-500 to-violet-600 bg-clip-text text-5xl font-black text-transparent">
              W
            </span>

            <div>
              <h1 className="text-2xl font-extrabold text-slate-950">
                WebStudio
              </h1>
              <p className="text-[11px] text-slate-500">
                Design · Develop · Grow
              </p>
            </div>
          </Link>
        )}

        {/* Desktop Navigation */}
        <div
          className={`mx-auto hidden items-center gap-1 rounded-full transition-all duration-300 lg:flex ${
            scrolled
              ? "bg-white/30 px-3 py-2 shadow-lg shadow-slate-900/10 backdrop-blur-xl"
              : "bg-transparent px-0 py-0"
          }`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-violet-600 text-white shadow-md"
                    : "text-slate-800 hover:bg-violet-50 hover:text-violet-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Get a Quote */}
        {!scrolled && (
          <Link
            to="/contact"
            className="hidden shrink-0 items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-700 lg:flex"
          >
            Get a Quote
            <ArrowRight size={16} />
          </Link>
        )}

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-auto shrink-0 rounded-lg p-2 text-slate-900 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="mx-auto mt-2 w-full max-w-[1460px] rounded-2xl border border-slate-200 bg-white/95 px-5 py-5 shadow-xl backdrop-blur-xl lg:hidden">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 font-semibold transition ${
                  isActive
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-700 hover:bg-violet-50"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-violet-600 px-5 py-3 font-bold text-white"
          >
            Get a Quote
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
