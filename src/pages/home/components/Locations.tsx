import { Link } from "react-router-dom";

const location = {
  name: "King Mobile Tyres - Edinburgh",
  address: "Edinburgh & The Lothians",
  city: "Edinburgh",
  postcode: "",
  phone: "0131 322 1736",
  mapUrl: "https://maps.app.goo.gl/T3aXWs4xryTegE15A",
  image:
    "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=80",
};

export default function Locations() {
  return (
    <section id="locations" className="w-full py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-3">
            Find Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Edinburgh Location
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Our fully equipped depot in Edinburgh, Edinburgh serving the city and surrounding areas. Visit us or
            we&apos;ll come to you - home, office or roadside.
          </p>
        </div>

        {/* Card */}
        <div className="max-w-md mx-auto mb-10">
          <div className="group rounded-xl overflow-hidden border border-gray-100 bg-gray-50 hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative h-52 md:h-60 overflow-hidden">
              <img
                src={location.image}
                alt={location.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-white text-xs font-semibold px-3 py-1.5 rounded-xl">
                  <i className="ri-store-2-line"></i>
                  {location.postcode}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 md:p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">{location.name}</h3>
              <div className="flex flex-col gap-2.5 mb-5">
                <div className="flex items-start gap-3 text-gray-600 text-sm">
                  <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                    <i className="ri-map-pin-line text-emerald-400"></i>
                  </div>
                  <span>
                    {location.address}
                    <br />
                    {location.city}, {location.postcode}
                  </span>
                </div>
                <a
                  href={`tel:${location.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-gray-600 text-sm hover:text-emerald-600 transition-colors cursor-pointer"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-phone-line text-emerald-400"></i>
                  </div>
                  {location.phone}
                </a>
              </div>

              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-emerald-600 text-white text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-direction-line"></i>
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/locations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-emerald-600 transition-colors cursor-pointer"
          >
            View full location page with map
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}