import { Link } from "react-router-dom";

const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.kingmobiletyres.co.uk";

const location = {
  name: "Edinburgh Depot",
  address: "Edinburgh & The Lothians",
  city: "Edinburgh",
  postcode: "",
  phone: "0131 322 1736",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2239.8770761008627!2d-4.1090357236173025!3d55.847447773119384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x488841f91f1a10f9%3A0x5a8ab73cabc54922!2sSlick%20Mobile%20Tyres!5e0!3m2!1sen!2suk!4v1788333739415!5m2!1sen!2suk",
  mapUrl: "https://maps.app.goo.gl/T3aXWs4xryTegE15A",
};

const contactCards = [
  {
    icon: "ri-phone-line",
    title: "Call Us",
    lines: ["0131 322 1736"],
    action: "tel:0131 322 1736",
    actionText: "Call Now",
  },
  {
    icon: "ri-time-line",
    title: "Opening Hours",
    lines: ["Open 24 Hours, 7 Days a Week"],
    action: null,
    actionText: null,
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRepair",
      "@id": `${SITE_URL}/#localbusiness`,
      name: `King Mobile Tyres`,
      address: {
        "@type": "PostalAddress",
        streetAddress: location.address,
        addressLocality: location.city,
        postalCode: location.postcode,
        addressCountry: "GB",
      },
      telephone: location.phone,
      url: SITE_URL,
      hasMap: "https://www.google.com/maps/place/?q=place_id:0x488841f91f1a10f9:0x5a8ab73cabc54922",
      geo: {
        "@type": "GeoCoordinates",
        latitude: "55.8474477",
        longitude: "-4.1090357",
      },
      sameAs: [
        "https://www.facebook.com/profile.php?id=61571859642813",
        "https://maps.app.goo.gl/T3aXWs4xryTegE15A",
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      priceRange: "GBP GBP ",
      areaServed: [
        {
          "@type": "City",
          name: "Edinburgh",
        },
        {
          "@type": "City",
          name: "Livingston",
        },
        {
          "@type": "City",
          name: "Bathgate",
        },
        {
          "@type": "City",
          name: "Linlithgow",
        },
        {
          "@type": "City",
          name: "Broxburn",
        },
        {
          "@type": "City",
          name: "Dalkeith",
        },
        {
          "@type": "City",
          name: "Bonnyrigg",
        },
        {
          "@type": "City",
          name: "Penicuik",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "248",
        bestRating: "5",
        worstRating: "1",
      },
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", "name": "Alistair MacLeod" },
          reviewRating: { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
          reviewBody: "Had a blowout on the M8 near Townhead at 6 in the morning. Phoned Slick and they were with me in under an hour. Proper lifesaver, can't thank them enough.",
          datePublished: "2026-07-26",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", "name": "Nicola Fraser" },
          reviewRating: { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
          reviewBody: "Two new Pirellis fitted on the driveway in 40 minutes flat. Price was spot on  -  nearly GBP 60 cheaper than Kwik Fit.",
          datePublished: "2026-07-09",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", "name": "Pauline O'Donnell" },
          reviewRating: { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
          reviewBody: "Third time using Slick now and they never disappoint. Full set of Goodyear all-seasons on my XC40 fitted on my driveway in Partick.",
          datePublished: "2026-05-22",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: `${SITE_URL}/contact`,
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="w-full min-w-[320px] bg-white">
      {/* JSON-LD */}
      

      {/* Hero */}
      <section className="relative w-full bg-slate-950 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
            alt="Tyre fitting workshop"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 via-gray-950/90 to-gray-950" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors cursor-pointer">
              Home
            </Link>
            <i className="ri-arrow-right-s-line text-xs"></i>
            <span className="text-white">Contact</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-2xl">
            Get In Touch
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed">
            Whether you need a quote, want to book a fitting, or have a question about our services  -  we are here to help. Give us a call and speak directly to our team.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="w-full py-14 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-xl border border-gray-100 p-6 md:p-7 hover:shadow-lg transition-shadow"
              >
                <div className="w-11 h-11 flex items-center justify-center bg-emerald-600 text-white rounded-xl mb-4">
                  <i className={`${card.icon} text-white text-lg`}></i>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-3">{card.title}</h3>
                <div className="flex flex-col gap-1.5 mb-5">
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm text-gray-600">{line}</p>
                  ))}
                </div>
                {card.action && (
                  <a
                    href={card.action}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-red-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {card.actionText}
                    <i className="ri-arrow-right-line"></i>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depot */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
              Our Depot
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Visit Us in Edinburgh
            </h2>
            <p className="text-gray-500 text-sm md:text-base max-w-lg mx-auto">
              Our fully equipped depot in Edinburgh, Edinburgh. Call ahead or just drop by.
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
              <div className="h-56">
                <iframe
                  src={location.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map showing ${location.address}`}
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-5 md:p-6">
                <h3 className="text-base font-bold text-gray-900 mb-2">{location.name}</h3>
                <div className="flex flex-col gap-1.5 text-sm text-gray-600 mb-5">
                  <div className="flex items-start gap-2">
                    <i className="ri-map-pin-line text-emerald-400 mt-0.5"></i>
                    <span>
                      {location.address}<br />{location.city}, {location.postcode}
                    </span>
                  </div>
                  <a
                    href={`tel:${location.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 hover:text-emerald-600 transition-colors cursor-pointer"
                  >
                    <i className="ri-phone-line text-emerald-400"></i>
                    {location.phone}
                  </a>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <i className="ri-direction-line"></i>
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leave a Google Review CTA */}
      <section className="w-full py-16 md:py-20 bg-stone-50">
        <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
          {/* Google icon */}
          <div className="w-14 h-14 flex items-center justify-center bg-white rounded-xl border border-gray-200 mx-auto mb-5 shadow-sm">
            <span className="text-[#4285F4] text-2xl font-bold leading-none font-sans">G</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Love Our Service? Let Others Know!
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-lg mx-auto mb-3">
            Your review helps fellow Glaswegians find a reliable mobile tyre fitter  -  and it means the world to our small team.
          </p>

          {/* Star display */}
          <div className="flex items-center justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-7 h-7 flex items-center justify-center">
                <i className="ri-star-fill text-yellow-500 text-xl"></i>
              </div>
            ))}
            <span className="text-gray-400 text-sm ml-2">4.9 rating</span>
          </div>

          <a
            href="https://maps.app.goo.gl/T3aXWs4xryTegE15A"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2.5 bg-[#4285F4] hover:bg-[#3367D6] text-white text-sm font-semibold px-7 py-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap shadow-sm"
          >
            <i className="ri-google-fill text-base"></i>
            Leave a Google Review
            <i className="ri-arrow-right-up-line"></i>
          </a>

          <p className="text-gray-400 text-xs mt-4">
            It only takes a minute and helps support a local Edinburgh business.
          </p>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="w-full py-14 md:py-20 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-xl mx-auto mb-5">
            <i className="ri-phone-line text-white text-2xl"></i>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Emergency? Call Us Now
          </h2>
          <p className="text-white/80 text-sm md:text-base max-w-lg mx-auto mb-8">
            Flat tyre? Blowout? Stuck roadside? Our emergency mobile fitting team is on standby.
            Call us now for immediate assistance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:0131 322 1736"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-emerald-600 text-sm font-semibold px-7 py-3.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              0131 322 1736
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}