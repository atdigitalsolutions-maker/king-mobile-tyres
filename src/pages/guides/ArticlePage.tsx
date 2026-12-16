import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { siteArticles } from "../../data/articles";
import { locationMicrosites } from "../../data/locations";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = siteArticles.find((a) => a.slug === slug) || siteArticles[0];
  const relatedArticles = siteArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const localHubs = locationMicrosites.slice(0, 8);

  useEffect(() => {
    document.title = article.metaTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", article.metaDescription);
    }
    window.scrollTo(0, 0);
  }, [article]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <header className="sticky top-0 z-50 bg-slate-950 text-white px-4 py-4 border-b border-gray-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/" className="font-extrabold text-xl">
            King <span className="text-emerald-400">Mobile Tyres</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/guides" className="text-sm text-gray-300 hover:text-white hidden sm:inline">
              All Guides
            </Link>
            <a href="tel:01313221736" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-sm">
              Call 24/7: 0131 322 1736
            </a>
          </div>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 py-12">
        <nav className="text-xs text-gray-500 mb-6 flex items-center gap-2">
          <Link to="/" className="text-emerald-600 hover:text-emerald-500">Home</Link>
          <span>/</span>
          <Link to="/guides" className="text-emerald-600 hover:text-emerald-500">Guides &amp; Services</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">{article.category}</span>
        </nav>

        <span className="inline-block bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
          {article.category} | {article.readTime}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
          {article.title}
        </h1>
        <p className="text-lg text-gray-600 mb-8 border-l-4 border-emerald-600 pl-4">
          {article.summary}
        </p>

        <div className="space-y-8 bg-white border border-gray-200 rounded-xl p-6 sm:p-10 shadow-sm mb-10">
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{sec.heading}</h2>
              <p className="text-gray-700 leading-relaxed">{sec.body}</p>
            </section>
          ))}

          <section className="pt-6 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {article.faqs.map((faq) => (
                <div key={faq.question} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-1">{faq.question}</h3>
                  <p className="text-gray-600 text-sm">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="bg-slate-950 text-white rounded-xl p-8 text-center mb-12">
          <h2 className="text-2xl font-extrabold mb-2">Need Urgent Mobile Tyre Help in Edinburgh & The Lothians?</h2>
          <p className="text-gray-300 text-sm mb-6 max-w-xl mx-auto">
            Our mobile fitting vans arrive in 45-60 minutes with car, EV, run-flat, and commercial van tyres ready to fit on-site.
          </p>
          <a href="tel:01313221736" className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-3.5 rounded-xl text-base">
            Call Dispatch Now: 0131 322 1736
          </a>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {relatedArticles.map((rel) => (
            <Link key={rel.slug} to={/guides/ + rel.slug} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-emerald-500 transition">
              <span className="text-xs font-bold text-emerald-600 hover:text-emerald-500 block mb-1">{rel.category}</span>
              <h3 className="font-bold text-sm text-gray-900">{rel.title}</h3>
            </Link>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="font-bold text-base mb-3">Popular Mobile Tyre Fitting Areas</h3>
          <div className="flex flex-wrap gap-2">
            {localHubs.map((loc) => (
              <Link key={loc.slug} to={/mobile-tyre-fitting- + loc.slug} className="text-xs bg-gray-100 hover:bg-emerald-50 text-gray-700 px-3 py-1.5 rounded-full font-medium">
                Mobile Tyres {loc.name}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}