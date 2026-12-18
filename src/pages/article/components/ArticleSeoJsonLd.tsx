import type { Article } from "@/mocks/articles";

const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.kingmobiletyres.co.uk";

interface Props {
  article: Article;
}

export default function ArticleSeoJsonLd({ article }: Props) {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.metaDescription,
    "image": article.image,
    "datePublished": article.publishedAt,
    "dateModified": article.publishedAt,
    "author": {
      "@type": "Organization",
      "name": "King Mobile Tyres",
      "url": SITE_URL
    },
    "publisher": {
      "@type": "Organization",
      "name": "King Mobile Tyres",
      "url": SITE_URL
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/articles/${article.slug}`
    },
    "keywords": article.keywords.join(", "),
    "articleSection": article.category
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Articles",
        "item": `${SITE_URL}/articles`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": article.title,
        "item": `${SITE_URL}/articles/${article.slug}`
      }
    ]
  };

  return (
    <>
      
      
    </>
  );
}