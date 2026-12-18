const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.kingmobiletyres.co.uk";

const articlesListSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "name": "Mobile Tyre Fitting Articles &amp; Guides | King Mobile Tyres",
      "description": "Expert guides, tips, and local tyre fitting information from King Mobile Tyres. 60+ articles covering mobile tyre fitting across the UK.",
      "url": `${SITE_URL}/articles`,
      "publisher": {
        "@type": "Organization",
        "name": "King Mobile Tyres",
        "url": SITE_URL
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${SITE_URL}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Articles",
          "item": `${SITE_URL}/articles`
        }
      ]
    }
  ]
};

export default function ArticlesSeoJsonLd() {
  return (
    
  );
}