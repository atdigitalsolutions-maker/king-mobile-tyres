import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { articles, CATEGORIES } from "@/mocks/articles";
import ArticleCard from "./components/ArticleCard";
import ArticlesSeoJsonLd from "./components/ArticlesSeoJsonLd";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCategory = activeCategory === "All" || a.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="w-full min-w-[320px]">
      <ArticlesSeoJsonLd />
      <Navbar />

      {/* Hero */}
      <section className="relative w-full bg-slate-950 pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
            alt="Mobile tyre fitting articles and guides"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Link to="/" className="text-gray-400 hover:text-emerald-300 text-sm transition-colors">Home</Link>
            <i className="ri-arrow-right-s-line text-gray-600 text-sm"></i>
            <span className="text-gray-300 text-sm">Articles</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Tyre Tips, Guides &amp;<br className="hidden md:block" /> Local Fitting Advice
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Expert advice on mobile tyre fitting across Edinburgh and Central Scotland, tyre safety, brand comparisons, and everything you need to keep your vehicle road-ready.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="w-full bg-white border-b border-gray-100 sticky top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-semibold px-4 py-2 rounded-xl whitespace-nowrap cursor-pointer transition-all ${
                    activeCategory === cat
                      ? "bg-emerald-600 text-white text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-gray-400">
                <i className="ri-search-line text-sm"></i>
              </div>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-400 focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <main className="w-full bg-gray-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {filtered.length > 0 ? (
            <>
              <p className="text-xs text-gray-400 mb-6">
                Showing <strong className="text-gray-700">{filtered.length}</strong> article{filtered.length !== 1 ? "s" : ""}
                {activeCategory !== "All" && <span> in <strong className="text-gray-700">{activeCategory}</strong></span>}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 text-gray-300">
                <i className="ri-article-line text-5xl"></i>
              </div>
              <p className="text-gray-500 text-sm">No articles found for your search.</p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                className="mt-4 text-xs text-emerald-600 hover:text-red-700 font-semibold cursor-pointer whitespace-nowrap"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* CTA Banner */}
      <section className="w-full bg-emerald-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Need a Tyre Fitted Today?</h2>
          <p className="text-red-100 text-sm mb-6">We come to your home, office or roadside - anywhere in Edinburgh and Central Scotland. Same-day service available.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/#contact"
              className="bg-white text-emerald-600 font-bold text-sm px-6 py-3 rounded-xl hover:bg-emerald-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Fitting
            </Link>
            <a
              href="tel:0131 322 1736"
              className="border-2 border-white text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-emerald-500 transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
            >
              <i className="ri-phone-line"></i>
              0131 322 1736
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
