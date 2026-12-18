const footerLinks = {
  Services: [
    { label: "Emergency Fitting", href: "/#services" },
    { label: "Home & Driveway", href: "/#services" },
    { label: "Office Fitting", href: "/#services" },
    { label: "Puncture Repair", href: "/#services" },
    { label: "Wheel Balancing", href: "/#services" },
    { label: "Fleet & Commercial", href: "/#services" },
  ],
  Coverage: [
    { label: "Edinburgh City Centre", href: "/areas/Edinburgh-city-centre" },
    { label: "Livingston", href: "/areas/Livingston" },
    { label: "Bathgate", href: "/areas/east-kilbride" },
    { label: "Linlithgow", href: "/areas/Linlithgow" },
    { label: "Broxburn", href: "/areas/Broxburn" },
    { label: "All Edinburgh Areas", href: "/areas" },
  ],
  Company: [
    { label: "Our Locations", href: "/locations" },
    { label: "Coverage Areas", href: "/areas" },
    { label: "Articles", href: "/articles" },
    { label: "Contact", href: "/contact" },
    { label: "Why Choose Us", href: "/#whyus" },
    { label: "Pricing", href: "/#pricing" },
  ],
};

const citationLinks = [
  {
    label: "Google Business",
    href: "https://maps.app.goo.gl/T3aXWs4xryTegE15A",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61571859642813",
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-12 border-b border-white/10">
          {/* Left */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 flex items-center justify-center bg-emerald-600 text-white rounded-xl">
                <i className="ri-car-line text-white text-base"></i>
              </div>
              <span className="text-lg font-bold text-white">
                Slick<span className="text-emerald-400">Mobile</span>Tyres
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-8">
              Professional mobile tyre fitting across Edinburgh and surrounding areas. We come to you - home,
              office or roadside. Fast, reliable and fully insured.
            </p>

            <div className="flex flex-col gap-3">
              
            </div>
          </div>

          {/* Right links */}
          <div className="grid grid-cols-3 gap-6">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <p className="text-white text-xs font-semibold tracking-widest uppercase mb-5">
                  {heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-emerald-300 text-sm transition-colors cursor-pointer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
            <p className="text-gray-500 text-xs">
              &copy; {new Date().getFullYear()} King Mobile Tyres. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <a
                href="https://www.facebook.com/profile.php?id=61571859642813"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-emerald-300 transition-colors cursor-pointer"
                aria-label="Facebook"
              >
                <i className="ri-facebook-fill"></i>
              </a>
              <a
                href="https://maps.app.goo.gl/T3aXWs4xryTegE15A"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-emerald-300 transition-colors cursor-pointer"
                aria-label="Google Maps"
              >
                <i className="ri-map-pin-fill"></i>
              </a>
            </div>
          </div>

          {/* Subtle citations */}
          <nav
            aria-label="Business listings"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
          >
            {citationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-gray-600 text-xs hover:text-gray-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}