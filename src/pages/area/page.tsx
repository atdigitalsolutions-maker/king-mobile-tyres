import { useParams, Link } from "react-router-dom";
import { areas } from "@/mocks/areas";
import NotFound from "@/pages/NotFound";

export default function AreaPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = areas.find((a) => a.slug === slug);

  if (!area) return <NotFound />;

  const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.kingmobiletyres.co.uk";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": area.title,
        "description": area.metaDescription,
        "url": `${SITE_URL}/areas/${area.slug}`,
      },
      {
        "@type": "AutoRepair",
        "@id": `${SITE_URL}/#localbusiness`,
        "name": `King Mobile Tyres  -  ${area.name}`,
        "description": area.description,
        "telephone": area.phone,
        "hasMap": "https://www.google.com/maps/place/?q=place_id:0x488841f91f1a10f9:0x5a8ab73cabc54922",
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "55.8474477",
          "longitude": "-4.1090357"
        },
        "sameAs": [
          "https://www.facebook.com/profile.php?id=61571859642813",
          "https://maps.app.goo.gl/T3aXWs4xryTegE15A"
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Edinburgh & The Lothians",
          "addressLocality": "Edinburgh",
          "postalCode": "",
          "addressCountry": "GB",
        },
        "areaServed": {
          "@type": "City",
          "name": area.name,
        },
        "priceRange": "GBP GBP ",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `Mobile Tyre Services in ${area.name}`,
          "itemListElement": area.services.map((s) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": s,
              "description": `${s} in ${area.name}. Mobile tyre fitting at your location.`
            }
          }))
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "248",
          "bestRating": "5",
          "worstRating": "1"
        },
        "review": [
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Alistair MacLeod" },
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
            "reviewBody": "Had a blowout on the M8 near Townhead at 6 in the morning. Phoned Slick and they were with me in under an hour. Proper lifesaver, can't thank them enough.",
            "datePublished": "2026-07-26"
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Nicola Fraser" },
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
            "reviewBody": "Two new Pirellis fitted on the driveway in 40 minutes flat. Price was spot on  -  nearly GBP 60 cheaper than Kwik Fit.",
            "datePublished": "2026-07-09"
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Pauline O'Donnell" },
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
            "reviewBody": "Third time using Slick now and they never disappoint. Full set of Goodyear all-seasons on my XC40 fitted on my driveway in Partick.",
            "datePublished": "2026-05-22"
          }
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59",
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Coverage Areas",
            "item": `${SITE_URL}/areas`,
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": area.name,
            "item": `${SITE_URL}/areas/${area.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": area.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a,
          },
        })),
      },
    ],
  };

  const relatedAreas = areas.filter((a) => a.slug !== area.slug).slice(0, 3);

  return (
    <div className="w-full min-w-[320px] bg-white">
      {/* JSON-LD */}
      

      {/* Hero */}
      <section className="relative w-full bg-slate-950 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-0 opacity-20">
          <img
            src={area.image}
            alt={area.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/70 via-gray-950/80 to-gray-950" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors cursor-pointer">
              Home
            </Link>
            <i className="ri-arrow-right-s-line text-xs"></i>
            <Link to="/areas" className="hover:text-white transition-colors cursor-pointer">
              Coverage Areas
            </Link>
            <i className="ri-arrow-right-s-line text-xs"></i>
            <span className="text-white">{area.name}</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-3xl">
            {area.title}
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed mb-8">
            {area.excerpt}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${area.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 bg-emerald-600 text-white hover:bg-emerald-500 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              Call {area.phone}
            </a>
            <a
              href={`tel:${area.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              Call for Quote
            </a>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="w-full py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Main content */}
            <div className="lg:col-span-3">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
                Mobile Tyre Fitting in {area.name}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                {area.title}
              </h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-10">
                {area.description}
              </p>

              {/* Services */}
              <h3 className="text-xl font-bold text-gray-900 mb-5">
                Services Available in {area.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12">
                {area.services.map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3"
                  >
                    <div className="w-8 h-8 flex items-center justify-center bg-emerald-600 text-white rounded-xl shrink-0">
                      <i className="ri-check-line text-white text-sm"></i>
                    </div>
                    <span className="text-sm text-gray-700">{s}</span>
                  </div>
                ))}
              </div>

              {/* Map */}
              <h3 className="text-xl font-bold text-gray-900 mb-5">
                Service Area Map
              </h3>
              <div className="rounded-xl overflow-hidden border border-gray-100 h-72 md:h-96 mb-12">
                <iframe
                  src={area.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map showing ${area.name} service area`}
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Keywords */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Keywords
              </h3>
              <div className="flex flex-wrap gap-2 mb-12">
                {area.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-md"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              {/* FAQs */}
              <h3 className="text-xl font-bold text-gray-900 mb-5">
                Frequently Asked Questions  -  {area.name}
              </h3>
              <div className="flex flex-col gap-4">
                {area.faqs.map((faq, i) => (
                  <details
                    key={i}
                    className="group bg-gray-50 rounded-xl border border-gray-100"
                  >
                    <summary className="flex items-center justify-between cursor-pointer p-5 text-sm font-semibold text-gray-900">
                      {faq.q}
                      <i className="ri-arrow-down-s-line text-gray-400 text-lg group-open:rotate-180 transition-transform"></i>
                    </summary>
                    <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Quick contact */}
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-4">
                  Book Fitting in {area.name}
                </h3>
                <div className="flex flex-col gap-3">
                  <a
                    href={`tel:${area.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 bg-emerald-600 text-white hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-phone-line"></i>
                    {area.phone}
                  </a>
                  <a
                    href={area.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-400 text-gray-900 text-sm font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-direction-line"></i>
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Nearby areas */}
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-4">
                  Nearby Areas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {area.nearby.map((n) => (
                    <span
                      key={n}
                      className="text-xs text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-md"
                    >
                      <i className="ri-map-pin-line text-emerald-400 mr-1"></i>
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Population */}
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  Population Served
                </h3>
                <p className="text-2xl font-bold text-emerald-600">{area.population}</p>
                <p className="text-xs text-gray-500 mt-1">people across the area</p>
              </div>

              {/* Depot */}
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-3">
                  Our Edinburgh Depot
                </h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <i className="ri-map-pin-line text-emerald-400 mt-0.5"></i>
                    <span>24/7 Mobile Service  -  Edinburgh & The Lothians</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related areas */}
      <section className="w-full py-14 md:py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Other Areas We Cover
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedAreas.map((ra) => (
              <Link
                key={ra.slug}
                to={`/areas/${ra.slug}`}
                className="group rounded-xl overflow-hidden border border-gray-200 bg-white hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={ra.image}
                    alt={ra.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {ra.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{ra.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}