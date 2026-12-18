const brands = [
  "Michelin", "Pirelli", "Continental", "Goodyear",
  "Bridgestone", "Dunlop", "Yokohama", "Hankook",
  "Falken", "Toyo", "BFGoodrich", "Firestone",
];

const reasons = [
  {
    icon: "ri-map-pin-2-line",
    title: "We Come to You",
    desc: "No need to drive to a garage. We fit tyres at your home, workplace, or roadside.",
  },
  {
    icon: "ri-time-line",
    title: "Fast Response",
    desc: "Most bookings fulfilled the same day. Emergency call-outs within 2 hours.",
  },
  {
    icon: "ri-price-tag-3-line",
    title: "Transparent Pricing",
    desc: "No hidden charges. The price we quote is the price you pay - every time.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Fully Insured",
    desc: "All technicians are fully trained, certified and comprehensively insured.",
  },
];

export default function WhyUs() {
  return (
    <section className="w-full bg-stone-50 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-xl mb-4">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              We Make Tyre Fitting
              <br />
              <span className="text-emerald-400">Effortless.</span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed max-w-md">
              King Mobile Tyres was founded with one mission - to take the hassle out of
              getting new tyres. No queuing, no waiting rooms, no wasted journeys.
              Just professional fitting at a time and place that suits you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map((r) => (
              <div key={r.title} className="bg-white rounded-2xl p-6 flex flex-col gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-emerald-50 rounded-xl">
                  <i className={`${r.icon} text-emerald-600 text-lg`}></i>
                </div>
                <h4 className="text-sm font-bold text-gray-900">{r.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand logos */}
        <div>
          <p className="text-center text-xs font-semibold text-gray-400 tracking-widest uppercase mb-8">
            Stocking All Major Tyre Brands
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {brands.map((brand) => (
              <span
                key={brand}
                className="bg-white border border-gray-200 text-gray-600 text-xs font-semibold px-4 py-2 rounded-xl"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
