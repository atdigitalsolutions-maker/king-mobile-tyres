export default function BookingForm() {
  return (
    <section id="contact" className="w-full bg-stone-50 py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left info */}
          <div>
            <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-xl mb-4">
              Book a Fitting
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Get Your Tyres
              <br />
              <span className="text-emerald-400">Fitted Today</span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-md">
              Call us now and speak directly to our fitting team. We confirm your booking over the phone and give you a real-time ETA. Same-day slots are often available.
            </p>

            {/* Contact details */}
            <div className="flex flex-col gap-5">
              {[
                { icon: "ri-phone-line", label: "Phone", value: "0131 322 1736" },
                { icon: "ri-map-pin-2-line", label: "Depot", value: "24/7 Mobile Service - Edinburgh & The Lothians" },
                { icon: "ri-time-line", label: "Hours", value: "Open 24 / 7" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 flex items-center justify-center bg-red-100 rounded-xl flex-shrink-0">
                    <i className={`${item.icon} text-emerald-600 text-lg`}></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                    <p className="text-sm text-gray-800 font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right CTA card */}
          <div className="bg-white rounded-3xl p-8 md:p-10 text-center">
            <div className="w-16 h-16 flex items-center justify-center bg-red-100 rounded-xl mx-auto mb-6">
              <i className="ri-phone-line text-emerald-600 text-3xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Call to Book</h3>
            <p className="text-gray-500 text-sm mb-8 max-w-xs mx-auto">
              Speak to a real person. No forms, no waiting - just fast, friendly service.
            </p>

            <a
              href="tel:0131 322 1736"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white hover:bg-emerald-500 transition-colors text-white font-semibold text-sm px-8 py-4 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              0131 322 1736
            </a>

            <p className="text-xs text-gray-400 mt-6">
              We answer calls 24 hours a day, 7 days a week.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}