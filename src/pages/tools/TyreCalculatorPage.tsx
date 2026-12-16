import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { locationMicrosites } from "../../data/locations";

export default function TyreCalculatorPage() {
  // Size Calculator State
  const [w1, setW1] = useState(205);
  const [a1, setA1] = useState(55);
  const [r1, setR1] = useState(16);

  const [w2, setW2] = useState(225);
  const [a2, setA2] = useState(45);
  const [r2, setR2] = useState(17);

  // Tread Depth Checker State
  const [treadMm, setTreadMm] = useState(2.4);
  const [hasBulge, setHasBulge] = useState(false);

  useEffect(() => {
    document.title = "Free Tyre Size & Legal Tread Depth Calculator | King Mobile Tyres";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "Compare tyre sizes, rolling diameter, and speedometer variance, or check your tyre tread depth against the 1.6mm legal minimum. Free tool by King Mobile Tyres."
      );
    }

    const existing = document.getElementById("tyre-calculator-schema");
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.id = "tyre-calculator-schema";
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "King Mobile Tyres Tyre Size & Tread Depth Calculator",
      url: "https://kingmobiletyres.co.uk/tools/tyre-size-calculator",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" }
    });
    document.head.appendChild(script);
    window.scrollTo(0, 0);
  }, []);

  // Calculations for Tyre 1 (Original) & Tyre 2 (New)
  const sidewall1 = (w1 * a1) / 100;
  const diam1 = r1 * 25.4 + 2 * sidewall1;
  const circ1 = diam1 * Math.PI;

  const sidewall2 = (w2 * a2) / 100;
  const diam2 = r2 * 25.4 + 2 * sidewall2;
  const circ2 = diam2 * Math.PI;

  const diamDiffMm = diam2 - diam1;
  const pctDiff = diam1 > 0 ? (diamDiffMm / diam1) * 100 : 0;
  const actualSpeedAt60 = diam1 > 0 ? 60 * (diam2 / diam1) : 60;
  const isSafeVariance = Math.abs(pctDiff) <= 2.5;

  // Tread Safety Status
  const isIllegal = treadMm < 1.6 || hasBulge;
  const isAdvisory = !isIllegal && treadMm < 3.0;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            King <span className="text-emerald-400">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/guides" className="text-sm text-gray-300 hover:text-white hidden sm:inline">
              Guides
            </Link>
            <Link to="/areas" className="text-sm text-gray-300 hover:text-white hidden sm:inline">
              100 Areas
            </Link>
            <a href="tel:01313221736" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-sm">
              Call 24/7: 0131 322 1736
            </a>
          </div>
        </div>
      </header>

      <section className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
            Free Interactive Motorist Tool
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
            Tyre Size Comparison &amp; Tread Depth Calculator
          </h1>
          <p className="text-gray-300 max-w-2xl text-base sm:text-lg">
            Check rolling diameter and speedometer accuracy when changing wheel or tyre sizes, and test whether your tread depth meets the strict 1.6mm legal minimum in Edinburgh & The Lothians.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12 space-y-12">
        {/* TOOL 1: TYRE SIZE & SPEEDOMETER CALCULATOR */}
        <section className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 shadow-sm">
          <h2 className="text-2xl font-extrabold mb-2">1. Tyre Size &amp; Speedometer Variance Calculator</h2>
          <p className="text-gray-600 text-sm mb-8">
            Enter your factory tyre size on the left and your proposed replacement size on the right (found on your tyre sidewall, e.g. 205/55 R16).
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-base mb-4 text-gray-900">Original / Current Tyre Size</h3>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Width (mm)</label>
                  <input
                    type="number"
                    value={w1}
                    onChange={(e) => setW1(Number(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 font-bold text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Profile (%)</label>
                  <input
                    type="number"
                    value={a1}
                    onChange={(e) => setA1(Number(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 font-bold text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Rim (in)</label>
                  <input
                    type="number"
                    value={r1}
                    onChange={(e) => setR1(Number(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 font-bold text-gray-900"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Overall Diameter: <strong>{diam1.toFixed(1)} mm</strong> | Sidewall: <strong>{sidewall1.toFixed(1)} mm</strong>
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-base mb-4 text-gray-900">New / Comparison Tyre Size</h3>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Width (mm)</label>
                  <input
                    type="number"
                    value={w2}
                    onChange={(e) => setW2(Number(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 font-bold text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Profile (%)</label>
                  <input
                    type="number"
                    value={a2}
                    onChange={(e) => setA2(Number(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 font-bold text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Rim (in)</label>
                  <input
                    type="number"
                    value={r2}
                    onChange={(e) => setR2(Number(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 font-bold text-gray-900"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                Overall Diameter: <strong>{diam2.toFixed(1)} mm</strong> | Sidewall: <strong>{sidewall2.toFixed(1)} mm</strong>
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-xs text-gray-500 block mb-1">Diameter Difference</span>
              <span className="text-2xl font-extrabold text-gray-900">
                {diamDiffMm >= 0 ? "+" : ""}
                {diamDiffMm.toFixed(1)} mm ({pctDiff >= 0 ? "+" : ""}
                {pctDiff.toFixed(2)}%)
              </span>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-xs text-gray-500 block mb-1">Actual Speed at 60 MPH</span>
              <span className="text-2xl font-extrabold text-gray-900">{actualSpeedAt60.toFixed(1)} mph</span>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 text-center">
              <span className="text-xs text-gray-500 block mb-1">Fitment Tolerance (+/- 2.5%)</span>
              <span className={`text-lg font-extrabold ${isSafeVariance ? "text-emerald-600" : "text-red-600"}`}>
                {isSafeVariance ? "Within Safe Tolerance" : "Outside +/- 2.5% Limit"}
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-500">
            Circumference change: {circ1.toFixed(0)} mm vs {circ2.toFixed(0)} mm. Always match or exceed your vehicle's factory Load Index and Speed Rating.{" "}
            <Link to="/guides/reading-tyre-sidewall-sizes" className="text-emerald-600 hover:text-emerald-500 font-semibold">
              Learn how to read sidewall markings -&gt;
            </Link>
          </p>
        </section>

        {/* TOOL 2: LEGAL TREAD DEPTH & SAFETY CHECKER */}
        <section className="bg-white border border-gray-200 rounded-xl p-6 sm:p-10 shadow-sm">
          <h2 className="text-2xl font-extrabold mb-2">2. Legal Tyre Tread Depth &amp; Safety Checker</h2>
          <p className="text-gray-600 text-sm mb-6">
            Slide to your measured tread depth (in millimetres) and check for any sidewall damage to verify compliance with UK law and MOT regulations.
          </p>

          <div className="max-w-xl space-y-6 mb-8">
            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>Measured Tread Depth:</span>
                <span className="text-lg">{treadMm.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="8.0"
                step="0.1"
                value={treadMm}
                onChange={(e) => setTreadMm(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.5 mm (Bald)</span>
                <span>1.6 mm (Legal Min)</span>
                <span>3.0 mm (Advisory)</span>
                <span>8.0 mm (New)</span>
              </div>
            </div>

            <label className="flex items-center gap-3 text-sm font-medium text-gray-800 cursor-pointer">
              <input
                type="checkbox"
                checked={hasBulge}
                onChange={(e) => setHasBulge(e.target.checked)}
                className="w-4 h-4"
              />
              Tyre has a sidewall bulge, deep cut, or exposed cord
            </label>
          </div>

          <div
            className={`rounded-xl p-6 border ${
              isIllegal
                ? "bg-red-50 border-red-300 text-red-950"
                : isAdvisory
                ? "bg-amber-50 border-amber-300 text-amber-950"
                : "bg-emerald-50 border-emerald-300 text-emerald-950"
            }`}
          >
            <h3 className="text-xl font-extrabold mb-2">
              {isIllegal
                ? "ILLEGAL / UNSAFE TO DRIVE - Immediate Replacement Required"
                : isAdvisory
                ? "LEGAL BUT LOW TREAD - Replacement Recommended Soon"
                : "LEGAL & SAFE TREAD DEPTH"}
            </h3>
            <p className="text-sm mb-4">
              {isIllegal
                ? "Driving with tread below 1.6mm or a sidewall bulge is an immediate MOT failure and carries a fine of up to GBP 2,500 and 3 penalty points per illegal tyre. Call King Mobile Tyres on 0131 322 1736 for fast mobile fitting."
                : isAdvisory
                ? "Your tread is above the 1.6mm legal minimum, but wet stopping distances increase sharply below 3.0mm. Book a convenient mobile replacement before wet weather."
                : "Your tread depth is comfortably above the 1.6mm legal minimum. Continue checking tyre pressures monthly."}
            </p>
            <a
              href="tel:01313221736"
              className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl text-sm"
            >
              Book Mobile Tyre Fitting: 0131 322 1736
            </a>
          </div>
        </section>

        {/* INTERNAL LINKS TO GUIDES & LOCAL AREAS */}
        <section className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="font-bold text-base mb-3">24/7 Mobile Tyre Fitting Across Edinburgh & The Lothians</h3>
          <div className="flex flex-wrap gap-2">
            {locationMicrosites.slice(0, 14).map((loc) => (
              <Link
                key={loc.slug}
                to={`/mobile-tyre-fitting-${loc.slug}`}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full font-medium"
              >
                Mobile Tyres {loc.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}