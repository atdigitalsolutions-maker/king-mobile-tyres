import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://www.kingmobiletyres.co.uk").replace(
  /\/+$/,
  ""
);

const HOME = {
  title:
    "King Mobile Tyres Edinburgh | Mobile Tyre Fitting & 24/7 Emergency Service",
  description:
    "King Mobile Tyres provides professional mobile tyre fitting across Edinburgh, Livingston, Bathgate, Linlithgow and Central Scotland. 24/7 emergency service, same-day fitting at your home, office or roadside. Fully insured. Call 0131 322 1736.",
  keywords:
    "mobile tyre fitting Edinburgh, Edinburgh mobile tyres, tyre fitting at home Edinburgh, emergency tyre fitting Edinburgh, 24 hour tyre fitting Edinburgh, mobile tyre fitting Scotland, puncture repair Edinburgh, mobile tyre fitting Livingston, mobile tyre fitting Bathgate",
};

interface SeoData {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogType: string;
  image?: string;
}

async function resolveSeo(pathname: string): Promise<SeoData> {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  if (path === "/") {
    return { ...HOME, canonical: `${SITE_URL}/`, ogType: "website" };
  }

  if (path === "/articles") {
    return {
      title: "Mobile Tyre Fitting Articles & Guides | King Mobile Tyres",
      description:
        "Expert guides, tips, and local tyre fitting information from King Mobile Tyres. 60+ articles covering mobile tyre fitting across the UK.",
      keywords:
        "mobile tyre fitting articles, tyre guides, tyre tips UK, tyre safety, mobile tyre fitting advice",
      canonical: `${SITE_URL}/articles`,
      ogType: "website",
    };
  }

  const articleMatch = path.match(/^\/articles\/([^/]+)$/);
  if (articleMatch) {
    const { articles } = await import("@/mocks/articles");
    const article = articles.find((a) => a.slug === articleMatch[1]);
    if (article) {
      return {
        title: `${article.title} | King Mobile Tyres`,
        description: article.metaDescription,
        keywords: article.keywords.join(", "),
        canonical: `${SITE_URL}/articles/${article.slug}`,
        ogType: "article",
        image: article.image,
      };
    }
  }

  if (path === "/areas") {
    return {
      title: "Mobile Tyre Fitting Coverage Areas | King Mobile Tyres",
      description:
        "Discover all areas covered by King Mobile Tyres across Edinburgh and Central Scotland. Mobile tyre fitting at your home, office or roadside across 12 locations.",
      keywords:
        "mobile tyre fitting areas, Edinburgh tyre coverage, mobile tyre fitting Central Scotland, tyre fitting Livingston, tyre fitting Bathgate",
      canonical: `${SITE_URL}/areas`,
      ogType: "website",
    };
  }

  const areaMatch = path.match(/^\/areas\/([^/]+)$/);
  if (areaMatch) {
    const { areas } = await import("@/mocks/areas");
    const area = areas.find((a) => a.slug === areaMatch[1]);
    if (area) {
      return {
        title: area.metaTitle,
        description: area.metaDescription,
        keywords: area.keywords.join(", "),
        canonical: `${SITE_URL}/areas/${area.slug}`,
        ogType: "website",
        image: area.image,
      };
    }
  }

  if (path === "/locations") {
    return {
      title: "Our Edinburgh Depot | King Mobile Tyres",
      description:
        "Visit King Mobile Tyres at our Edinburgh depot on 24/7 Mobile Service - Edinburgh & The Lothians. Fully stocked with premium and budget tyre brands. Emergency same-day fitting available.",
      keywords:
        "tyre fitting Edinburgh depot, tyre shop Edinburgh, King Mobile Tyres location, Edinburgh tyre centre",
      canonical: `${SITE_URL}/locations`,
      ogType: "website",
    };
  }

  if (path === "/contact") {
    return {
      title: "Contact King Mobile Tyres | Edinburgh Mobile Tyre Fitting",
      description:
        "Contact King Mobile Tyres for mobile tyre fitting in Edinburgh. Call 0131 322 1736 for quotes, bookings and 24/7 emergency service across Central Scotland.",
      keywords:
        "contact King Mobile Tyres, mobile tyre fitting Edinburgh contact, tyre fitting quote Edinburgh",
      canonical: `${SITE_URL}/contact`,
      ogType: "website",
    };
  }

  return { ...HOME, canonical: `${SITE_URL}/`, ogType: "website" };
}

function upsertMeta(selector: string, attributes: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(selector: string) {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) el.remove();
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function SeoHeadManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    let cancelled = false;

    resolveSeo(pathname).then((seo) => {
      if (cancelled) return;

      document.title = seo.title;
      upsertCanonical(seo.canonical);

      upsertMeta('meta[name="description"]', { name: "description" }, seo.description);
      upsertMeta('meta[name="keywords"]', { name: "keywords" }, seo.keywords);

      upsertMeta('meta[property="og:title"]', { property: "og:title" }, seo.title);
      upsertMeta('meta[property="og:description"]', { property: "og:description" }, seo.description);
      upsertMeta('meta[property="og:type"]', { property: "og:type" }, seo.ogType);
      upsertMeta('meta[property="og:url"]', { property: "og:url" }, seo.canonical);

      upsertMeta('meta[name="twitter:card"]', { name: "twitter:card" }, "summary_large_image");
      upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, seo.title);
      upsertMeta(
        'meta[name="twitter:description"]',
        { name: "twitter:description" },
        seo.description
      );

      if (seo.image) {
        upsertMeta('meta[property="og:image"]', { property: "og:image" }, seo.image);
        upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, seo.image);
      } else {
        removeMeta('meta[property="og:image"]');
        removeMeta('meta[name="twitter:image"]');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}