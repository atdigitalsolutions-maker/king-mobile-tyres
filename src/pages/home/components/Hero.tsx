export default function Hero() {
  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full h-[90vh] min-h-[620px] flex items-center overflow-hidden pt-20 md:pt-24">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl">
          <h1 className="leading-tight mb-6 tracking-tight">
            <span className="block text-6xl md:text-8xl font-extrabold text-white mb-2">
              King Mobile Tyres
            </span>
            <span className="block text-4xl md:text-6xl font-bold text-white">
              Fitted at Your Door
            </span>
          </h1>

          <p className="text-white/75 text-lg md:text-xl font-light mb-10 leading-relaxed max-w-lg">
            Professional mobile tyre fitting across Edinburgh and Central Scotland - wherever you are. No waiting, no
            garage visit needed. We come to your home, office or roadside.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:0131 322 1736"
              className="flex items-center justify-center gap-2 bg-emerald-600 text-white hover:bg-emerald-500 transition-colors text-white font-semibold text-base px-8 py-4 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <i className="ri-phone-line"></i>
              Call 0131 322 1736
            </a>
            <button
              onClick={scrollToServices}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 transition-colors text-white font-semibold text-base px-8 py-4 rounded-xl cursor-pointer whitespace-nowrap"
            >
              <i className="ri-arrow-right-line"></i>
              Our Services
            </button>
          </div>

          <a
            href="https://maps.app.goo.gl/T3aXWs4xryTegE15A"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2 mt-4 text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
          >
            <i className="ri-map-pin-line text-emerald-300"></i>
            View us on Google Maps
          </a>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-6 mt-12">
            {[
              { icon: "ri-shield-check-line", text: "Fully Insured" },
              { icon: "ri-time-line", text: "Same-Day Available" },
              { icon: "ri-star-fill", text: "4.9 Rated" },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-white/70 text-sm">
                <i className={`${badge.icon} text-emerald-300`}></i>
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
