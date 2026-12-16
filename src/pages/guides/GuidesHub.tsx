import { useEffect } from "react";
import { Link } from "react-router-dom";
import { siteArticles } from "../../data/articles";
import { locationMicrosites } from "../../data/locations";

export default function GuidesHub() {
  useEffect(() => {
    document.title = "Mobile Tyre Services & UK Tyre Safety Guides | King Mobile Tyres Edinburgh";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Explore 24/7 emergency mobile tyre fitting, BSAU159 puncture repairs, locking wheel nut removal, and UK tyre tread law guides from King Mobile Tyres.");
    }
  }, []);

  const featuredTowns = locationMicrosites.slice(0, 12);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            King <span className="text-emerald-400">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/areas" className="text-sm text-gray-300 hover:text-white hidden sm:inline">
              100 Coverage Areas
            </Link>
            <a href="tel:01313221736" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-sm">
              Call 24/7: 0131 322 1736
            </a>
          </div>
        </div>
      </header>

      <section className="bg-slate-950 text-white py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block bg-emerald-600/20 text-emerald-300 border-emerald-500/30 border px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            Expert Advice &amp; Mobile Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
            Mobile Tyre Services &amp; UK Tyre Safety Guides
          </h1>
          <p className="text-gray-300 max-w-2xl text-base sm:text-lg">
            In-depth guides on emergency mobile tyre replacement, British Standard puncture repairs, locking wheel nut extraction, and UK legal tyre requirements across Edinburgh & The Lothians.
          </p>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {siteArticles.map((article) => (
            <article key={article.slug} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="bg-emerald-50 text-emerald-600 font-bold px-2.5 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-gray-500">{article.readTime}</span>
                </div>
                <h2 className="text-xl font-bold mb-3 text-gray-900">
                  <Link to={/guides/ + article.slug} className="text-emerald-600 hover:text-emerald-500 transition">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-gray-600 text-sm mb-5">{article.summary}</p>
              </div>
              <Link to={/guides/ + article.slug} className="text-emerald-600 hover:text-emerald-500 font-semibold text-sm inline-flex items-center">
                Read full guide -&gt;
              </Link>
            </article>
          ))}
        </div>

        <section className="bg-white border border-gray-200 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-2">Local 24/7 Mobile Tyre Fitting Hubs</h2>
          <p className="text-gray-600 text-sm mb-6">
            Need immediate assistance? Select your nearest Edinburgh & The Lothians location below:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {featuredTowns.map((loc) => (
              <Link
                key={loc.slug}
                to={/mobile-tyre-fitting- + loc.slug}
                className="bg-gray-50 hover:bg-emerald-50 border border-gray-200 px-3 py-2 rounded-xl text-sm text-gray-700 font-medium transition"
              >
                {loc.name} ({loc.postcodes})
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}