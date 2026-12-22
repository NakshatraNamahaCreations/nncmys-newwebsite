"use client";

import React, { useEffect, useState, useMemo } from "react";
import axios, { AxiosResponse } from "axios";
import { Container, Row, Col } from "react-bootstrap";
import { LOCAL_BLOGS } from "@/data/blogs";
import BlogCard from "@/components/BlogCard";
import ViewAllBtn from "@/pages/ViewAllBtn";
import { useRouter } from "next/navigation";

// ===== API & ASSETS =====
const API_URL = "https://api.nakshatranamahacreations.in/api/blogs";
const ASSET_BASE = "https://api.nakshatranamahacreations.in";
const PAGE_SIZE = 10;
const CITY = "Mysore";

// ===== Types =====
interface ApiBlog {
  _id?: string;
  title?: string;
  slug?: string;   // ✅ ADD THIS
  bannerImage?: string;
  description?: string;
  services?: string[];
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  date?: string;
  category?: string;
}

interface ApiResponse {
  data?: ApiBlog[];
  totalPages?: number;
  currentPage?: number;
  totalDocuments?: number;
}

export interface BlogCardData {
  id: string;
  title: string;
  description: string;
  date: string; // already human-formatted for rendering
  category: string;
  link: string;
  banner: string;
}

// ===== Helpers =====
const slugify = (s = "") =>
  s.trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");

const pickDate = (b: ApiBlog) =>
  new Date(
    b.publishedAt || b.createdAt || b.updatedAt || b.date || Date.now()
  ).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const normalizeApi = (blog: ApiBlog): BlogCardData => {
  const title = blog.title ?? "Untitled";
  const rawBanner = blog.bannerImage;

  const banner =
    typeof rawBanner === "string" && rawBanner.startsWith("http")
      ? rawBanner
      : rawBanner
      ? `${ASSET_BASE}/uploads/${rawBanner}`
      : "/media/blogs/placeholder.png";

  return {
    id: String(blog._id ?? blog.slug),
    title,
    description: (blog.description || "")
      .replace(/<[^>]+>/g, "")
      .slice(0, 150),
    date: pickDate(blog),
    category:
      blog.services?.length
        ? blog.services.join(", ")
        : blog.category || "General",
    link: `/blog/${blog.slug}`,   // ✅ USE BACKEND SLUG
    banner,
  };
};

const buildUrl = ({ page = 1, limit = PAGE_SIZE }: { page?: number; limit?: number }) => {
  const u = new URL(API_URL);
  u.searchParams.set("page", String(page));
  u.searchParams.set("limit", String(limit));
  u.searchParams.set("city", CITY); // <-- Mysore only
  return u.toString();
};

// ===== Static Blogs (edit these as you like) =====
type StaticBlog = {
  id: number | string;
  title: string;
  description: string;
  date: string; // e.g., "April 30, 2025" or ISO string
  category: string;
  link: string;
  banner: string;
};

const STATIC_BLOGS: StaticBlog[] = [
  ...LOCAL_BLOGS.map((b) => ({
    id: b.slug,
    title: b.title,
    description: b.description,
    date: new Date(b.updated).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }),
    category: b.category,
    link: `/blog/${b.slug}`,
    banner: b.image,
  })),
  {
    id: 1007,
    title: "7 Questions to Ask Before You Hire a Website Development Company",
    description: "Questions about ownership, scope, mobile speed, SEO, content and support.",
    date: "December 21, 2026",
    category: "Website Development",
    link: "/blog/questions-to-ask-before-hiring-a-website-development-company",
    banner: "/images/concept1.jpg",
  },
  {
    id: 1008,
    title: "Spreadsheet, Ready-Made CRM or Custom CRM: Which Does Your Business Need?",
    description: "When a spreadsheet is enough, and when a CRM is worth it.",
    date: "December 21, 2026",
    category: "Software",
    link: "/blog/spreadsheet-vs-ready-made-crm-vs-custom-crm",
    banner: "/images/tech/webdev2.jpg",
  },
  {
    id: 1009,
    title: "When Is React JS the Right Choice for a Business Website?",
    description: "A simple way to decide if React JS suits your business website.",
    date: "December 21, 2026",
    category: "Website Development",
    link: "/blog/when-is-react-js-right-for-a-business-website",
    banner: "/images/reactjs.jpg",
  },
  {
    id: 1010,
    title: "CSR, SSR or SSG? Picking a Rendering Strategy for SEO-Friendly React Sites",
    description: "How to choose a rendering strategy for each type of page.",
    date: "December 21, 2026",
    category: "Website Development",
    link: "/blog/csr-vs-ssr-vs-ssg-for-seo-friendly-react-sites",
    banner: "/images/react11.jpg",
  },
  {
    id: 1011,
    title: "A 5-minute website health check for business owners",
    description: "Five quick checks you can do on your phone.",
    date: "December 21, 2026",
    category: "Website Design",
    link: "/blog/five-minute-website-health-check",
    banner: "/images/buissness.jpg",
  },
  {
    id: 1000,
    title: "How Much Does App Development Cost in Mysore?",
    description:
      "What decides the price of an app, the costs people often miss, and how to keep your budget under control.",
    date: "December 21, 2026",
    category: "App Development",
    link: "/blog/app-development-cost-in-mysore",
    banner: "/images/blog4.webp",
  },
  {
    id: 1001,
    title: "How a Well-Designed Website Can Help Businesses Stand Out",
    description:
      "A behind-the-scenes look at our discovery, design, and development workflow.",
    date: "October 22, 2024",
    category: "Process",
    link: "/blog/well-designed-website-benefits",
    banner: "/images/blog.webp",
  },
  {
    id: 1002,
    title: "How Custom Website Development Can Drive Growth",
    description:
      "A handy checklist to kickstart consistent branding across all channels.",
    date: "October 22, 2024",
    category: "Branding",
    link: "/blog/custom-website-development-growth",
    banner: "/images/blog1.webp",
  },

    {
    id: 1003,
    title: "How Website Speed Optimization Impacts Conversion",
    description:
      "",
    date: "October 12, 2024",
    category: "Branding",
    link: "/blog/how-website-speed-optimization-impacts-conversion",
    banner: "/images/blog3.webp",
  },
      {
    id: 1004,
    title: "The Role of Mobile Apps in Business Operations",
    description:
      "",
    date: "October 10, 2024",
    category: "Branding",
    link: "/blog/role-of-mobile-apps-in-business",
    banner:  "/images/blog4.webp",
  },
      {
    id: 1005,
    title: "Why Mobile-Optimized Websites Are Crucial Today",
    description:
      "",
    date: "October 9, 2024",
    category: "Branding",
    link: "/blog/why-mobile-optimized-websites-are-crucial",
    banner: "/images/blog5.webp",
  },
      {
    id: 1006,
    title: "How 2D Animation Can Simplify Sales Communication",
    description:
      "",
    date: "October 5, 2024",
    category: "Branding",
    link: "/blog/2d-animation-sales-communication",
    banner: "/images/blog6.webp",
  },
];

const normalizeStatic = (b: StaticBlog): BlogCardData => ({
  id: String(b.id),
  title: b.title,
  description: b.description,
  date: new Date(b.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }),
  category: b.category,
  link: b.link,
  banner: b.banner || "/media/blogs/placeholder.png",
});

// ===== Component =====
const BlogClient: React.FC = () => {
  const router = useRouter();

  const [blogs, setBlogs] = useState<BlogCardData[]>([]);
  const [staticBlogs] = useState<BlogCardData[]>(() =>
    STATIC_BLOGS.map(normalizeStatic)
  );

  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  // initial load
  useEffect(() => {
    (async () => {
      try {
        const url = buildUrl({ page: 1 });
        const res: AxiosResponse<ApiResponse> = await axios.get(url, { timeout: 8000 });
        const list = Array.isArray(res.data?.data) ? res.data!.data! : [];
        setBlogs(list.map(normalizeApi));
        setTotalPages(res.data?.totalPages ?? 1);
        setCurrentPage(res.data?.currentPage ?? 1);
      } catch (e) {
        // The list above already shows every post kept on this site
        console.warn("Blog API not available", e);
      }
    })();
  }, []);

  const handleViewMore = async () => {
    if (currentPage >= totalPages) return;
    setLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      const url = buildUrl({ page: nextPage });
      const res: AxiosResponse<ApiResponse> = await axios.get(url, { timeout: 8000 });
      const list = Array.isArray(res.data?.data) ? res.data!.data! : [];
      setBlogs((prev) => [...prev, ...list.map(normalizeApi)]);
      setCurrentPage(nextPage);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingMore(false);
    }
  };

  // Show our own posts at once, then add any newer posts from the API
  const merged = useMemo(() => {
    const own = new Set(staticBlogs.map((b) => b.link));
    return [...staticBlogs, ...blogs.filter((b) => !own.has(b.link))];
  }, [blogs, staticBlogs]);

  return (
    <Container style={{ marginTop: 24, marginBottom: 24 }}>
        <>
          <Row>
            {merged.map((card) => (
              <Col sm={4} key={card.id} className="mb-4">
                <div onClick={() => router.push(card.link)} style={{ cursor: "pointer" }}>
                  <BlogCard card={card} />
                </div>
              </Col>
            ))}
          </Row>

          {currentPage < totalPages && (
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <ViewAllBtn onClick={handleViewMore} disabled={loadingMore} />
              {loadingMore && (
                <div style={{ marginTop: 12, fontSize: 13, opacity: 0.7 }}>
                  Loading more…
                </div>
              )}
            </div>
          )}
        </>
    </Container>
  );
};

export default BlogClient;
