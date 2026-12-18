const services = [
  {
    title: "Emergency Roadside Fitting",
    description:
      "Broken down or suffered a blowout? Our rapid-response team reaches you fast - wherever you are across Edinburgh and Central Scotland.",
    icon: "ri-roadster-line",
    features: ["Available 7 days a week", "Rapid response dispatch", "All major roads covered"],
  },
  {
    title: "Home & Driveway Service",
    description:
      "Stay at home while we do the work. We arrive at your driveway and fit your new tyres while you relax.",
    icon: "ri-home-gear-line",
    features: ["Evening slots available", "Book in advance", "No disruption to your day"],
  },
  {
    title: "Office & Workplace Fitting",
    description:
      "We visit your workplace during business hours so your team stays on the road without taking time off.",
    icon: "ri-building-2-line",
    features: ["Fleet discounts available", "Bulk bookings welcome", "Minimal downtime"],
  },
  {
    title: "Tyre Repair & Puncture Fix",
    description:
      "Not every puncture needs a replacement. Our technicians assess and repair where possible, saving you money.",
    icon: "ri-tools-line",
    features: ["Free tyre inspection", "Fast same-day repair", "Honest assessment"],
  },
  {
    title: "Wheel Balancing",
    description:
      "Vibrations at speed? We carry professional wheel-balancing equipment on every van for a smooth, safe ride.",
    icon: "ri-settings-3-line",
    features: ["On-site balancing", "Reduces tyre wear", "Improves fuel efficiency"],
  },
  {
    title: "Fleet & Commercial Vehicles",
    description:
      "Dedicated account management and priority scheduling for businesses running fleets of any size.",
    icon: "ri-truck-line",
    features: ["Dedicated account manager", "Priority scheduling", "Monthly invoicing"],
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-xl mb-4">
              What We Do
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Mobile Tyre Services
              <br />
              <span className="text-emerald-400">Across Edinburgh &amp; Central Scotland</span>
            </h2>
          </div>
          <p className="text-gray-500 text-base max-w-sm leading-relaxed md:text-right">
            From emergency call-outs to planned replacements, we cover every tyre need across Greater Edinburgh.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-gray-50 hover:bg-emerald-600 text-white transition-colors duration-300 rounded-2xl p-7 flex flex-col gap-4 cursor-pointer"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-red-100 group-hover:bg-white/20 rounded-xl transition-colors">
                <i className={`${service.icon} text-emerald-600 group-hover:text-white text-xl transition-colors`}></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 group-hover:text-white/80 text-sm leading-relaxed transition-colors flex-1">
                {service.description}
              </p>
              <ul className="flex flex-col gap-1.5 mt-1">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-400 group-hover:text-white/70 transition-colors">
                    <i className="ri-checkbox-circle-line text-emerald-300 group-hover:text-white/80 transition-colors"></i>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
