import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const isLocations = location.pathname === "/locations";
  const isAreas = location.pathname === "/areas" || location.pathname.startsWith("/areas/");
  const isContact = location.pathname === "/contact";
  const isArticles = location.pathname.startsWith("/articles") || location.pathname.startsWith("/article");
  const links = ["Services", "Coverage", "Testimonials"];

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    if (!isHome) {
      window.location.href = `/#${id.toLowerCase()}`;
      return;
    }
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || !isHome ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* Logo area - brand removed, kept for layout balance */}
        <div className="w-8 h-8 md:hidden"></div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap hover:text-emerald-400 ${
                scrolled || !isHome ? "text-gray-700" : "text-white/90"
              }`}
            >
              {link}
            </button>
          ))}
          <Link
            to="/articles"
            className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap hover:text-emerald-400 ${
              scrolled || !isHome ? "text-gray-700" : "text-white/90"
            } ${isArticles ? "text-emerald-400" : ""}`}
          >
            Articles
          </Link>
          <Link
            to="/locations"
            className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap hover:text-emerald-400 ${
              scrolled || !isHome ? "text-gray-700" : "text-white/90"
            } ${isLocations ? "text-emerald-400" : ""}`}
          >
            Locations
          </Link>
          <Link
            to="/areas"
            className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap hover:text-emerald-400 ${
              scrolled || !isHome ? "text-gray-700" : "text-white/90"
            } ${isAreas ? "text-emerald-400" : ""}`}
          >
            Areas
          </Link>
          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap hover:text-emerald-400 ${
              scrolled || !isHome ? "text-gray-700" : "text-white/90"
            } ${isContact ? "text-emerald-400" : ""}`}
          >
            Contact
          </Link>
        </nav>

        {/* CTA phone - icon only on md, full button on lg */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="https://www.facebook.com/profile.php?id=61571859642813"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className={`flex items-center justify-center w-9 h-9 rounded-xl transition-colors cursor-pointer hover:text-emerald-400 ${
              scrolled || !isHome ? "text-gray-500" : "text-white/70"
            }`}
            aria-label="Facebook"
          >
            <i className="ri-facebook-fill text-base"></i>
          </a>
          <a
            href="tel:0131 322 1736"
            className="lg:hidden flex items-center justify-center w-10 h-10 bg-emerald-600 text-white hover:bg-emerald-500 transition-colors text-white rounded-xl cursor-pointer flex-shrink-0"
            aria-label="Call 0131 322 1736"
          >
            <i className="ri-phone-line text-lg"></i>
          </a>

          <a
            href="tel:0131 322 1736"
            className="hidden lg:flex items-center gap-2 bg-emerald-600 text-white hover:bg-emerald-500 transition-colors text-white text-sm font-semibold px-5 py-2.5 rounded-xl whitespace-nowrap cursor-pointer flex-shrink-0"
          >
            <i className="ri-phone-line"></i>
            0131 322 1736
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden text-xl cursor-pointer transition-colors ${scrolled || !isHome ? "text-gray-900" : "text-white"}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={menuOpen ? "ri-close-line" : "ri-menu-3-line"}></i>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left text-sm font-medium text-gray-700 hover:text-emerald-400 cursor-pointer whitespace-nowrap"
            >
              {link}
            </button>
          ))}
          <Link
            to="/articles"
            onClick={() => setMenuOpen(false)}
            className="text-left text-sm font-medium text-gray-700 hover:text-emerald-400 cursor-pointer whitespace-nowrap"
          >
            Articles
          </Link>
          <Link
            to="/locations"
            onClick={() => setMenuOpen(false)}
            className="text-left text-sm font-medium text-gray-700 hover:text-emerald-400 cursor-pointer whitespace-nowrap"
          >
            Locations
          </Link>
          <Link
            to="/areas"
            onClick={() => setMenuOpen(false)}
            className="text-left text-sm font-medium text-gray-700 hover:text-emerald-400 cursor-pointer whitespace-nowrap"
          >
            Areas
          </Link>
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="text-left text-sm font-medium text-gray-700 hover:text-emerald-400 cursor-pointer whitespace-nowrap"
          >
            Contact
          </Link>
          <a
            href="tel:0131 322 1736"
            className="flex items-center gap-2 bg-emerald-600 text-white text-white text-sm font-semibold px-5 py-2.5 rounded-xl w-fit cursor-pointer whitespace-nowrap"
          >
            <i className="ri-phone-line"></i>
            0131 322 1736
          </a>
        </div>
      )}
    </header>
  );
}