export const organization = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://lkmedia.net/#organization",
  name: "lkmedia",
  url: "https://lkmedia.net",
  logo: "https://lkmedia.net/logo.svg",
  founder: { "@type": "Person", name: "Lucas Kleipoedszus" },
  email: "lucas@lkmedia.net",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Felchenstraße 21",
    postalCode: "76437",
    addressLocality: "Rastatt",
    addressCountry: "DE",
  },
  sameAs: ["https://github.com/livvux"],
});

export const professionalService = () => ({
  ...organization(),
  "@type": "ProfessionalService",
  // Vor Ort: Mittelbaden und Südpfalz; Website-Pakete bundesweit.
  areaServed: [
    { "@type": "City", name: "Rastatt" },
    { "@type": "City", name: "Baden-Baden" },
    { "@type": "City", name: "Karlsruhe" },
    { "@type": "City", name: "Gaggenau" },
    { "@type": "City", name: "Bühl" },
    { "@type": "City", name: "Ettlingen" },
    { "@type": "City", name: "Durmersheim" },
    { "@type": "City", name: "Wörth am Rhein" },
    { "@type": "City", name: "Germersheim" },
    { "@type": "City", name: "Landau in der Pfalz" },
    { "@type": "State", name: "Baden-Württemberg" },
    { "@type": "State", name: "Rheinland-Pfalz" },
    { "@type": "Country", name: "Deutschland" },
  ],
});

/** Eine Leistungsseite als Service des Studios. */
export const service = (s: {
  name: string;
  description: string;
  url: string;
  lang: "de" | "en";
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${new URL(s.url, "https://lkmedia.net").href}#service`,
  name: s.name,
  description: s.description,
  url: new URL(s.url, "https://lkmedia.net").href,
  inLanguage: s.lang === "en" ? "en" : "de-DE",
  provider: { "@id": "https://lkmedia.net/#organization" },
});

export const blogPosting = (post: {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  author: string;
  image?: string;
  url: string;
  lang?: "de" | "en";
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${new URL(post.url, "https://lkmedia.net").href}#article`,
  url: new URL(post.url, "https://lkmedia.net").href,
  inLanguage: post.lang === "en" ? "en" : "de-DE",
  headline: post.title,
  description: post.description,
  datePublished: post.pubDate.toISOString(),
  dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
  author: { "@type": "Person", name: post.author },
  image: post.image ? new URL(post.image, "https://lkmedia.net").href : undefined,
  publisher: { "@id": "https://lkmedia.net/#organization" },
  mainEntityOfPage: new URL(post.url, "https://lkmedia.net").href,
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

export const breadcrumbs = (crumbs: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: new URL(c.url, "https://lkmedia.net").href,
  })),
});
