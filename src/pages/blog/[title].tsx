// src/pages/blog/[title].tsx

import Head from "next/head";
import Link from "next/link";
import type { GetServerSideProps, NextPage } from "next";
import BlogDetailsClient from "../../components/BlogDetailsClient";
import BlogArticle from "@/components/site/BlogArticle";
import { findLocalBlog, type LocalBlog } from "@/data/blogs";
import styles from "./Blogs1.module.css";

const API = "https://api.nakshatranamahacreations.in";

const stripHtml = (html: string = "") =>
  html.replace(/<[^>]*>/g, "");

type FaqItem = {
  question: string;
  answer: string;
};

type BlogPageData = {
  title: string;
  descriptionHtml: string;
  bannerUrl: string;
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  faqs: FaqItem[];
  slug: string;
};

type BlogPageProps = {
  blog: BlogPageData | null;
  local?: LocalBlog;
};

export const getServerSideProps: GetServerSideProps<
  BlogPageProps
> = async (ctx) => {
  const routeSlug = String(ctx.params?.title || "");

  if (!routeSlug) {
    return { notFound: true };
  }

  // Posts kept in this repository do not need the blog API
  const local = findLocalBlog(routeSlug);
  if (local) return { props: { blog: null, local } };

  try {
    const res = await fetch(
      `${API}/api/blogs/blog/slug/${encodeURIComponent(routeSlug)}`,
      { signal: AbortSignal.timeout(6000) }
    );

    // A server fault is temporary: do not tell Google the blog is gone
    if (res.status >= 500) throw new Error(`Blog API ${res.status}`);

    if (!res.ok) {
      return { notFound: true };
    }

    const json = await res.json();
    const found = json?.data;

    if (!found) {
      return { notFound: true };
    }

    const canonical = `https://www.nakshatranamahacreations.in/blog/${routeSlug}`;

    const bannerUrl =
      found.bannerImage?.startsWith?.("http")
        ? found.bannerImage
        : found.bannerImage
        ? `${API}/uploads/${found.bannerImage}`
        : "https://www.nakshatranamahacreations.in/media/blogs/placeholder.png";

    return {
      props: {
        blog: {
          title: found.title || "Blog",
          descriptionHtml: found.description || "",
          bannerUrl,
          metaTitle: found.metaTitle || found.title || "Blog",
          metaDescription:
            found.metaDescription ||
            stripHtml(found.description || "").slice(0, 160),
          canonical,
          faqs: Array.isArray(found.faqs) ? found.faqs : [],
          slug: routeSlug,
        },
      },
    };
  } catch {
    ctx.res.statusCode = 503;
    ctx.res.setHeader("Retry-After", "3600");
    return { props: { blog: null } };
  }
};

const BlogDetailsPage: NextPage<BlogPageProps> = ({ blog, local }) => {
  if (local) {
    return (
      <BlogArticle
        slug={local.slug}
        title={local.title}
        metaTitle={local.metaTitle}
        description={local.description}
        image={local.image}
        imageAlt={local.imageAlt}
        date={local.updated}
        updated
        intro={local.intro}
      >
        {local.sections.map((sec) => (
          <section key={sec.h}>
            <h2 className={styles["blog-subheading"]}>{sec.h}</h2>
            {sec.p?.map((t) => <p key={t}>{t}</p>)}
            {sec.list && <ul>{sec.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            {sec.after && <p>{sec.after}</p>}
          </section>
        ))}
        <p>
          {local.link.before}
          <Link href={local.link.href}>{local.link.text}</Link>
          {local.link.after}
        </p>
      </BlogArticle>
    );
  }

  if (!blog) {
    return (
      <div className="container text-center" style={{ padding: "160px 20px 80px" }}>
        <Head>
          <title>Blog temporarily unavailable | Nakshatra Namaha Creations</title>
        </Head>
        <h1>This blog is temporarily unavailable</h1>
        <p>
          Please try again later, or <Link href="/blog">see our other blogs</Link>.
        </p>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link rel="canonical" href={blog.canonical} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={blog.metaTitle} />
        <meta property="og:description" content={blog.metaDescription} />
        <meta property="og:url" content={blog.canonical} />
        <meta property="og:image" content={blog.bannerUrl} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog.metaTitle} />
        <meta name="twitter:description" content={blog.metaDescription} />
        <meta name="twitter:image" content={blog.bannerUrl} />
      </Head>

      <BlogDetailsClient blog={blog} />
    </>
  );
};

export default BlogDetailsPage;