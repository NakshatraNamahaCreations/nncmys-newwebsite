import type { ReactNode } from "react";
import Head from "next/head";

import InfoSection from "@/components/InfoSection";
import FloatingActions from "@/pages/FloatingActions";
import MobileBottomBar from "@/pages/MobileBottomBar";
import styles from "@/pages/blog/Blogs1.module.css";

const SITE = "https://www.nakshatranamahacreations.in";

type Props = {
  slug: string;
  title: string;
  /** Shorter title for Google results, when the heading is too long */
  metaTitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  date: string; // YYYY-MM-DD
  /** True when the date is a rewrite date, not the first publish date */
  updated?: boolean;
  intro: string;
  byline?: string;
  children: ReactNode;
};

/** Shared layout for blog posts written in this repository. */
export default function BlogArticle(p: Props) {
  const url = `${SITE}/blog/${p.slug}`;
  const metaTitle = p.metaTitle || p.title;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: `${SITE}${p.image}`,
    author: { "@type": "Organization", name: "Nakshatra Namaha Creations", url: SITE },
    publisher: {
      "@type": "Organization",
      name: "Nakshatra Namaha Creations",
      logo: { "@type": "ImageObject", url: `${SITE}/images/image.png` },
    },
    ...(p.updated ? {} : { datePublished: p.date }),
    dateModified: p.date,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  const shownDate = new Date(`${p.date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  });

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={p.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={p.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE}${p.image}`} />
        <meta property="og:site_name" content="Nakshatra Namaha Creations" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </Head>

      <article className={styles["blog-section"]}>
        <div className={styles["custom-container"]}>
          <div className={`row g-5 ${styles["blog-featured-image"]}`}>
            <div className="col-md-6">
              <img src={p.image} alt={p.imageAlt} className={styles["blog-banner-img"]} />
            </div>
            <div className="col-md-6">
              <h1 className={styles["blog-title1"]}>{p.title}</h1>
              <p className={styles["blog-intro"]}>{p.intro}</p>
              <p className={styles["meta-item"]}>
                <span className={styles["meta-label"]}>{p.updated ? "Updated on:" : "Published on:"}</span>
                <time dateTime={p.date} className={styles["meta-value"]}>{shownDate}</time>
              </p>
            </div>
          </div>

          <div className={styles["blog-article-content"]}>
            {p.children}
            {p.byline && <p><em>{p.byline}</em></p>}
          </div>
        </div>
      </article>

      <FloatingActions />
      <MobileBottomBar />
      <InfoSection />
    </>
  );
}
