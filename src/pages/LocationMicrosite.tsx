import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { locationMicrosites } from "../data/locations";

export default function LocationMicrosite() {
  const { slug } = useParams<{ slug: string }>();
  const cleanSlug = slug?.replace(/^mobile-tyre-fitting-/, "") || "";
  const location =
    locationMicrosites.find((loc) => loc.slug === cleanSlug) ||
    locationMicrosites[0];

  const nearby = locationMicrosites
    .filter((loc) => loc.region === location.region && loc.slug !== location.slug)
    .slice(0, 12);

  useEffect(() => {
    const pageTitle = `Prestige, 4x4 & EV Mobile Tyre Fitting __NAME__ (__POSTCODES__) | King Mobile Tyres`
      .replace(/__NAME__/g, location.name)
      .replace(/__POSTCODES__/g, location.postcodes);
    const descText = `Alloy-safe mobile tyre fitting in __NAME__ (__POSTCODES__) for prestige cars, 4x4 SUVs, run-flats & EVs along __ROADS__. Call King Mobile Tyres on 0131 322 1736.`
      .replace(/__NAME__/g, location.name)
      .replace(/__POSTCODES__/g, location.postcodes)
      .replace(/__ROADS__/g, location.keyRoads);

    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", descText);
    }

    const existingSchema = document.getElementById("microsite-autorepair-schema");
    if (existingSchema) existingSchema.remove();
    const script = document.createElement("script");
    script.id = "microsite-autorepair-schema";
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutoRepair",
      name: `King Mobile Tyres - ${location.name} (Prestige, 4x4, Run-Flat & EV Specialists)`,
      url: `https://kingmobiletyres.co.uk/mobile-tyre-fitting-${location.slug}`,
      telephone: "+441313221736",
      priceRange: "$$",
      description: descText,
      areaServed: {
        "@type": "Place",
        name: `${location.name}, ${location.region}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: location.name,
          addressRegion: location.region,
          postalCode: location.postcodes,
          addressCountry: "GB"
        }
      },
      openingHoursSpecification: [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59"
      }]
    });
    document.head.appendChild(script);
    window.scrollTo(0, 0);
  }, [location]);

  const heroCopy = `Dealer-level mobile tyre fitting for BMW, Mercedes, Audi, Land Rover, and Tesla drivers in __NAME__ (__POSTCODES__) and along __ROADS__. Touchless alloy protection and OEM tyres brought to your door.`
    .replace(/__NAME__/g, location.name)
    .replace(/__POSTCODES__/g, location.postcodes)
    .replace(/__ROADS__/g, location.keyRoads);

  const services = [
    {
      title: `OEM Prestige & Performance Tyres`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Michelin Pilot Sport, Pirelli P Zero, and Continental tyres stocked for __NAME__ drivers.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
    {
      title: `Run-Flat & Acoustic EV Fitting`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Specialist run-flat mounting and battery-safe jacking pads for Tesla and electric vehicles.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
    {
      title: `4x4 & SUV All-Terrain Tyres`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Heavy-load XL tyres fitted and digitally balanced on your driveway in __POSTCODES__.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
    {
      title: `Touchless Alloy Wheel Care`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
      desc: `Zero-scuff nylon-head fitting and precision locking wheel nut removal for diamond-cut rims.`.replace(/__NAME__/g, location.name).replace(/__POSTCODES__/g, location.postcodes),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 bg-slate-950 border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl tracking-tight">
            King <span className="text-emerald-400">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/guides" className="text-sm text-gray-300 hover:text-white hidden sm:inline">
              Guides
            </Link>
            <a
              href="tel:01313221736"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-sm sm:text-base"
            >
              Call 24/7: 0131 322 1736
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-14 sm:py-20 text-center">
        <span className="inline-block bg-emerald-600/20 text-emerald-300 border-emerald-500/30 border px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
          Prestige, 4x4, Run-Flat & EV Specialists | {location.region} ({location.postcodes})
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-4">
          Prestige, 4x4 & EV Mobile Tyres in <span className="text-emerald-400">{location.name}</span>
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg mb-8">
          {heroCopy}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:01313221736"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-xl text-lg"
          >
            Call Now: 0131 322 1736
          </a>
          <Link
            to="/#quote"
            className="bg-slate-900 border-slate-800 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl text-lg border"
          >
            Get a Fast Online Quote
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-slate-900 border-slate-800 border p-6 rounded-xl"
          >
            <h2 className="font-bold text-lg mb-2 text-white">{service.title}</h2>
            <p className="text-gray-400 text-sm">{service.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12 border-t border-gray-800">
        <h3 className="text-xl font-bold mb-4">
          Nearby {location.region} Mobile Tyre Locations
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {nearby.map((item) => (
            <Link
              key={item.slug}
              to={`/mobile-tyre-fitting-${item.slug}`}
              className="bg-slate-900 border-slate-800 hover:bg-slate-800 border px-3 py-2 rounded-xl text-sm text-gray-300 hover:text-white transition"
            >
              Mobile Tyres {item.name}
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm px-4">
        <p>
          (c) {new Date().getFullYear()} King Mobile Tyres | kingmobiletyres.co.uk | 24/7 Dispatch: 0131 322 1736
        </p>
      </footer>
    </div>
  );
}