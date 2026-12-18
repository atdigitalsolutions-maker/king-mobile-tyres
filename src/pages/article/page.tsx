import { useParams, Link, Navigate } from "react-router-dom";
import { articles } from "@/mocks/articles";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import ArticleSeoJsonLd from "./components/ArticleSeoJsonLd";
import ArticleCard from "@/pages/articles/components/ArticleCard";

const categoryColors: Record<string, string> = {
  "Local Service": "bg-red-100 text-red-700",
  "Tyre Tips": "bg-amber-100 text-amber-700",
  "Emergency & Safety": "bg-orange-100 text-orange-700",
  "Services": "bg-green-100 text-green-700",
  "Tyre Brands": "bg-gray-100 text-gray-700",
};

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) return <Navigate to="/articles" replace />;

  const related = articles
    .filter((a) => a.id !== article.id && (a.category === article.category || a.keywords.some((k) => article.keywords.includes(k))))
    .slice(0, 3);

  return (
    <div className="w-full min-w-[320px]">
      <ArticleSeoJsonLd article={article} />
      <Navbar />

      {/* Hero Image */}
      <div className="w-full h-64 md:h-96 mt-16 md:mt-20 overflow-hidden relative">
        <img
          src={article.image}
          alt={article.title}
          title={`${article.title} | King Mobile Tyres`}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
      </div>

      {/* Article */}
      <main className="w-full bg-white">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-10 md:py-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6 flex-wrap">
            <Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link to="/articles" className="hover:text-emerald-400 transition-colors">Articles</Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-gray-600 line-clamp-1">{article.title}</span>
          </nav>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className={`text-xs font-semibold px-3 py-1 rounded-xl whitespace-nowrap ${categoryColors[article.category] ?? "bg-gray-100 text-gray-700"}`}>
              {article.category}
            </span>
            <span className="text-xs text-gray-400 flex items-center gap-1 whitespace-nowrap">
              <i className="ri-calendar-line"></i>
              {new Date(article.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            <span className="text-xs text-gray-400 flex items-center gap-1 whitespace-nowrap">
              <i className="ri-time-line"></i>
              {article.readTime} min read
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-4xl font-black text-gray-900 leading-tight mb-6">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="text-base text-gray-600 leading-relaxed mb-8 border-l-4 border-emerald-400 pl-4 italic">
            {article.excerpt}
          </p>

          {/* Content */}
          <article
            className="prose prose-sm md:prose-base max-w-none
              prose-headings:font-black prose-headings:text-gray-900 prose-headings:leading-snug
              prose-h2:text-xl prose-h2:md:text-2xl prose-h2:mt-8 prose-h2:mb-4
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:text-sm prose-p:md:text-base
              prose-strong:text-gray-900 prose-strong:font-semibold
              prose-ul:text-sm prose-ul:md:text-base prose-li:text-gray-700 prose-li:leading-relaxed
              prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-gray-100">
            {article.keywords.map((kw) => (
              <span key={kw} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-xl">
                {kw}
              </span>
            ))}
          </div>

          {/* Author */}
          <div className="flex items-center gap-4 mt-8 p-5 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 flex items-center justify-center bg-emerald-600 text-white rounded-xl shrink-0">
              <i className="ri-car-line text-white text-xl"></i>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">{article.author}</p>
              <p className="text-xs text-gray-500">Professional mobile tyre fitting experts serving Edinburgh and Central Scotland.</p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 p-6 bg-emerald-600 text-white rounded-xl text-center">
            <h3 className="text-lg font-black text-white mb-2">Need Mobile Tyre Fitting?</h3>
            <p className="text-red-100 text-sm mb-4">We come to your home, office or roadside - anywhere in Edinburgh and Central Scotland.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:0131 322 1736"
                className="bg-white text-emerald-600 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-emerald-50 transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
              >
                <i className="ri-phone-line"></i>
                0131 322 1736
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="w-full bg-gray-50 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <h2 className="text-xl md:text-2xl font-black text-gray-900 mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/articles"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-red-700 cursor-pointer whitespace-nowrap"
              >
                <i className="ri-arrow-left-line"></i>
                Back to all articles
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
